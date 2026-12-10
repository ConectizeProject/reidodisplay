#!/usr/bin/env python3
"""One-shot scraper for reidodisplay.com.br public catalog."""

from __future__ import annotations

import json
import re
import time
import urllib.error
import urllib.parse
import urllib.request
from concurrent.futures import ThreadPoolExecutor, as_completed
from html import unescape
from pathlib import Path

BASE = 'https://www.reidodisplay.com.br'
ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / 'public'
CONTENT = ROOT / 'content'
UA = 'Mozilla/5.0 (compatible; ReiDoDisplayMirror/1.0)'
WORKERS = 12
PAUSE = 0.01
DOWNLOAD_PRODUCT_IMAGES = False


def log(msg: str) -> None:
  print(msg, flush=True)


def fetch(url: str, retries: int = 2) -> tuple[int, bytes, str]:
  last_err: Exception | None = None
  for attempt in range(retries):
    try:
      req = urllib.request.Request(url, headers={'User-Agent': UA, 'Accept': '*/*'})
      with urllib.request.urlopen(req, timeout=25) as res:
        data = res.read()
        final = res.geturl()
        return res.status, data, final
    except urllib.error.HTTPError as err:
      if err.code == 404:
        return 404, err.read() if err.fp else b'', url
      last_err = err
      time.sleep(0.25 * (attempt + 1))
    except Exception as err:  # noqa: BLE001
      last_err = err
      time.sleep(0.25 * (attempt + 1))
  raise RuntimeError(f'fetch failed {url}: {last_err}')


def decode_html(data: bytes) -> str:
  for enc in ('utf-8', 'latin-1', 'cp1252'):
    try:
      return data.decode(enc)
    except UnicodeDecodeError:
      continue
  return data.decode('latin-1', 'replace')


def strip_tags(html: str) -> str:
  html = re.sub(r'<script[\s\S]*?</script>', ' ', html, flags=re.I)
  html = re.sub(r'<style[\s\S]*?</style>', ' ', html, flags=re.I)
  html = re.sub(r'<br\s*/?>', '\n', html, flags=re.I)
  html = re.sub(r'</(p|div|li|h\d|tr|td)>', '\n', html, flags=re.I)
  html = re.sub(r'<[^>]+>', ' ', html)
  html = unescape(html)
  html = re.sub(r'[ \t]+', ' ', html)
  html = re.sub(r'\n\s*\n+', '\n', html)
  return html.strip()


def meta(html: str, name: str) -> str:
  patterns = [
    rf'<meta[^>]+(?:name|property)=["\']{re.escape(name)}["\'][^>]+content=["\']([^"\']*)["\']',
    rf'<meta[^>]+content=["\']([^"\']*)["\'][^>]+(?:name|property)=["\']{re.escape(name)}["\']',
  ]
  for pat in patterns:
    m = re.search(pat, html, re.I)
    if m:
      return unescape(m.group(1)).strip()
  return ''


def title_of(html: str) -> str:
  m = re.search(r'<title>(.*?)</title>', html, re.I | re.S)
  return strip_tags(m.group(1)) if m else ''


def h1_of(html: str) -> str:
  m = re.search(r'<h1[^>]*>(.*?)</h1>', html, re.I | re.S)
  return strip_tags(m.group(1)) if m else ''


def path_from_url(url: str) -> str:
  parsed = urllib.parse.urlparse(url)
  path = urllib.parse.unquote(parsed.path)
  if path.startswith('/'):
    path = path[1:]
  return path


def classify(path: str) -> str:
  if not path or path in ('/', 'default.asp'):
    return 'home'
  if re.match(r'^\d+~', path):
    return 'page'
  if re.match(r'^\d+_[^/]+$', path):
    underscores = path.count('_')
    return 'subcategory' if underscores >= 2 else 'category'
  if '~' in path:
    return 'product'
  return 'other'


def abs_url(url: str) -> str:
  return urllib.parse.urljoin(BASE + '/', url)


def local_media_path(url: str, kind: str) -> str:
  parsed = urllib.parse.urlparse(urllib.parse.urljoin(BASE + '/', url))
  name = Path(urllib.parse.unquote(parsed.path)).name
  name = re.sub(r'[^\w.\- +()\[\]]+', '_', name).strip() or 'file.bin'
  if kind == 'product':
    return f'/media/produtos/{name}'
  if kind == 'thumb':
    return f'/media/thumbs/{name}'
  return f'/{kind}/{name}'


def ensure_parent(path: Path) -> None:
  path.parent.mkdir(parents=True, exist_ok=True)


def download_asset(url: str, dest_rel: str) -> str | None:
  full = urllib.parse.urljoin(BASE + '/', url)
  dest = PUBLIC / dest_rel.lstrip('/')
  if dest.exists() and dest.stat().st_size > 0:
    return '/' + dest_rel.lstrip('/')
  try:
    status, data, _ = fetch(full)
    if status != 200 or not data:
      return None
    ensure_parent(dest)
    dest.write_bytes(data)
    return '/' + dest_rel.lstrip('/')
  except Exception as err:  # noqa: BLE001
    print('asset fail', full, err)
    return None


def extract_product_links(html: str) -> list[str]:
  links = re.findall(r'href=["\']([^"\']+~[^"\']+)["\']', html, re.I)
  out: list[str] = []
  seen: set[str] = set()
  for link in links:
    path = path_from_url(urllib.parse.urljoin(BASE + '/', link))
    if path in seen:
      continue
    if classify(path) != 'product':
      continue
    seen.add(path)
    out.append(path)
  return out


def extract_main_image(html: str) -> str | None:
  m = re.search(
    r'id=["\']imgClickAndChange["\'][^>]+src=["\']([^"\']+)["\']',
    html,
    re.I,
  )
  if m:
    return m.group(1)
  m = re.search(
    r'fundo-foto-pgproduto[\s\S]{0,1200}?(?:src|data-src)=["\']([^"\']+)["\']',
    html,
    re.I,
  )
  if m:
    return m.group(1)
  m = re.search(
    r'(?:src|data-src)=["\']([^"\']*/produtos/[^"\']+)["\']',
    html,
    re.I,
  )
  return m.group(1) if m else None


def extract_thumb(html: str, product_href: str) -> str | None:
  # find card around href
  idx = html.find(product_href)
  if idx < 0:
    return None
  chunk = html[max(0, idx - 800): idx + 200]
  m = re.search(r'(?:src|data-src)=["\']([^"\']+)["\']', chunk, re.I)
  return m.group(1) if m else None


def extract_guarantee(html: str) -> str:
  m = re.search(
    r'id=["\']garantia["\'][\s\S]*?<p[^>]*>(.*?)</p>',
    html,
    re.I,
  )
  return strip_tags(m.group(1)) if m else ''


def extract_description(html: str) -> str:
  m = re.search(
    r'id=["\']desc["\'][^>]*>([\s\S]*?)</div>\s*<div id=["\']garantia["\']',
    html,
    re.I,
  )
  if not m:
    m = re.search(r'id=["\']desc["\'][^>]*>([\s\S]*?)</div>', html, re.I)
  if not m:
    return ''
  text = strip_tags(m.group(1))
  text = re.sub(r'^Mais informações sobre este produto:\s*', '', text, flags=re.I)
  return text.strip()


def extract_availability(html: str) -> str:
  m = re.search(r'Disponibilidade:\s*</[^>]+>\s*([^<\n]+)', html, re.I)
  if m:
    return strip_tags(m.group(1))
  m = re.search(r'Disponibilidade:[\s\S]{0,120}', html, re.I)
  return strip_tags(m.group(0).replace('Disponibilidade:', '')) if m else ''


def extract_breadcrumb(html: str) -> list[dict[str, str]]:
  m = re.search(r'<ol class=["\']breadcrumb["\']>([\s\S]*?)</ol>', html, re.I)
  if not m:
    return []
  items = re.findall(r'<li[^>]*>([\s\S]*?)</li>', m.group(1), re.I)
  out: list[dict[str, str]] = []
  for item in items:
    href_m = re.search(r'href=["\']([^"\']+)["\']', item, re.I)
    name = strip_tags(item)
    name = re.sub(r'^In[ií]cio\s*', 'Início', name, flags=re.I)
    href = ''
    if href_m:
      href = path_from_url(urllib.parse.urljoin(BASE + '/', href_m.group(1)))
      if href in ('default.asp',):
        href = ''
    out.append({'name': name, 'path': href})
  return out


def extract_related(html: str) -> list[str]:
  m = re.search(r'Produtos Relacionados([\s\S]{0,30000})', html, re.I)
  if not m:
    return []
  return extract_product_links(m.group(1))[:12]


def extract_page_body(html: str) -> str:
  # institutional content often after h1
  m = re.search(r'<h1[^>]*>[\s\S]*?</h1>([\s\S]{0,20000})', html, re.I)
  if not m:
    return ''
  chunk = m.group(1)
  # cut before footer-ish markers
  for marker in ('whats_rodape', 'box_newsletter', 'class="footer"', 'id="footer"'):
    idx = chunk.lower().find(marker.lower())
    if idx > 200:
      chunk = chunk[:idx]
  # keep only meaningful paragraphs / content blocks
  text = strip_tags(chunk)
  # drop CSS leftovers
  lines = []
  for line in text.splitlines():
    line = line.strip()
    if not line:
      continue
    if line.startswith('.') or '{' in line or '}' in line:
      continue
    if line.startswith('div.') or 'z-index' in line:
      continue
    lines.append(line)
  return '\n'.join(lines).strip()


def extract_gallery_images(html: str) -> list[str]:
  imgs = re.findall(r'(?:src|data-src)=["\']([^"\']+)["\']', html, re.I)
  out: list[str] = []
  for src in imgs:
    if '/custom/' in src.lower() or src.lower().startswith('custom/'):
      out.append(src)
  # unique preserve order
  seen: set[str] = set()
  uniq = []
  for src in out:
    if src in seen:
      continue
    seen.add(src)
    uniq.append(src)
  return uniq


def parse_product_slug(path: str) -> dict[str, str]:
  # Nome~id~subId~catId~catName~subName
  parts = path.split('~')
  data = {
    'path': path,
    'slugName': parts[0] if parts else path,
    'id': parts[1] if len(parts) > 1 else '',
    'subcategoryId': parts[2] if len(parts) > 2 else '',
    'categoryId': parts[3] if len(parts) > 3 else '',
    'categorySlug': parts[4] if len(parts) > 4 else '',
    'subcategorySlug': parts[5] if len(parts) > 5 else '',
  }
  return data


def parse_category_slug(path: str) -> dict[str, str]:
  # 3_Troca-de-vidro OR 19_Apple_Troca-de-Display---Tela_9
  m = re.match(r'^(\d+)_(.+)$', path)
  if not m:
    return {'path': path, 'id': '', 'nameSlug': path}
  rest = m.group(2)
  parts = rest.split('_')
  if len(parts) >= 3 and parts[-1].isdigit():
    return {
      'path': path,
      'id': m.group(1),
      'nameSlug': '_'.join(parts[:-2]) if len(parts) > 2 else parts[0],
      'parentNameSlug': parts[-2],
      'parentId': parts[-1],
      'kind': 'subcategory',
    }
  return {
    'path': path,
    'id': m.group(1),
    'nameSlug': rest,
    'kind': 'category',
  }


def scrape_page(path: str) -> dict:
  url = f'{BASE}/{path}' if path else f'{BASE}/'
  status, data, final = fetch(url)
  html = decode_html(data)
  kind = classify(path)
  item: dict = {
    'path': path,
    'kind': kind,
    'status': status,
    'finalUrl': final,
    'title': title_of(html),
    'h1': h1_of(html),
    'description': meta(html, 'description') or meta(html, 'og:description'),
    'breadcrumb': extract_breadcrumb(html),
  }
  if status != 200:
    return item

  if kind == 'product':
    item.update(parse_product_slug(path))
    item['guarantee'] = extract_guarantee(html)
    item['body'] = extract_description(html)
    item['availability'] = extract_availability(html)
    item['related'] = extract_related(html)
    item['priceLabel'] = 'Sob Consulta'
    img = extract_main_image(html)
    if img:
      item['imageSource'] = img
      local = local_media_path(img, 'product')
      local_file = PUBLIC / local.lstrip('/')
      if local_file.exists() and local_file.stat().st_size > 0:
        item['image'] = local
      elif DOWNLOAD_PRODUCT_IMAGES:
        item['image'] = download_asset(img, local) or abs_url(img)
      else:
        item['image'] = abs_url(img)
    else:
      item['image'] = None
  elif kind in ('category', 'subcategory'):
    item.update(parse_category_slug(path))
    products = extract_product_links(html)
    seen: set[str] = set()
    uniq = []
    for p in products:
      if p in seen:
        continue
      seen.add(p)
      uniq.append(p)
    count_m = re.search(r'<b>(\d+)</b>\s*produtos nesta categoria', html, re.I)
    item['listedCount'] = int(count_m.group(1)) if count_m else len(uniq)
    item['products'] = uniq
  elif kind == 'page':
    item['body'] = extract_page_body(html)
    if 'Galeria' in path or 'galeria' in path.lower():
      gallery = []
      for src in extract_gallery_images(html):
        local = f"/custom/{Path(urllib.parse.unquote(urllib.parse.urlparse(urllib.parse.urljoin(BASE+'/', src)).path)).name}"
        downloaded = download_asset(src, local)
        if downloaded:
          gallery.append(downloaded)
      item['gallery'] = gallery
  elif kind == 'home':
    banners = []
    for src in re.findall(r'(?:src|data-src)=["\']([^"\']*banners_images/[^"\']+)["\']', html, re.I):
      name = Path(urllib.parse.unquote(urllib.parse.urlparse(urllib.parse.urljoin(BASE+'/', src)).path)).name
      local = f'/banners_images/{name}'
      downloaded = download_asset(src, local)
      if downloaded and downloaded not in banners:
        banners.append(downloaded)
    item['banners'] = banners
    # menu categories from mobile accordion links
    cats = []
    for href, name in re.findall(r'href=["\'](\d+_[^"\']+)["\'][^>]*>([^<]+)', html, re.I):
      cats.append({'path': href, 'name': unescape(name).strip()})
    # unique by path prefer first
    seen = set()
    menu = []
    for c in cats:
      if c['path'] in seen or not c['name']:
        continue
      seen.add(c['path'])
      menu.append(c)
    item['menuLinks'] = menu

  time.sleep(PAUSE)
  return item


def download_brand_assets() -> dict[str, str | None]:
  assets = {
    'favicon': ('imagens_do_site/favicon.ico', '/imagens_do_site/favicon.ico'),
    'appleTouch': ('imagens_do_site/apple-touch-icon.png', '/imagens_do_site/apple-touch-icon.png'),
    'logo': ('imagens_do_site/logos-site.png', '/imagens_do_site/logos-site.png'),
    'seguro': ('imagens_do_site/seguro.gif', '/imagens_do_site/seguro.gif'),
    'siteSeguro': ('imagens_do_site/site-seguro.png', '/imagens_do_site/site-seguro.png'),
    'pagamento': ('custom/formas-de-pagamento.png', '/custom/formas-de-pagamento.png'),
    'facebook': ('banners_images/logo-face.png', '/banners_images/logo-face.png'),
    'instagram': ('banners_images/logo-instagram.png', '/banners_images/logo-instagram.png'),
    'youtube': ('banners_images/logo-youtube.png', '/banners_images/logo-youtube.png'),
  }
  out: dict[str, str | None] = {}
  for key, (src, dest) in assets.items():
    out[key] = download_asset(src, dest)
  # 404 illustration
  try:
    status, data, _ = fetch(f'{BASE}/pagina-que-nao-existe-xyz-12345')
    html = decode_html(data)
    m = re.search(r'<img[^>]+src=["\'](data:image/png;base64,[^"\']+)["\']', html, re.I)
    if m:
      import base64
      b64 = m.group(1).split(',', 1)[1]
      dest = PUBLIC / 'imagens_do_site' / 'erro-404.png'
      ensure_parent(dest)
      dest.write_bytes(base64.b64decode(b64))
      out['error404'] = '/imagens_do_site/erro-404.png'
    else:
      out['error404'] = None
  except Exception as err:  # noqa: BLE001
    print('404 asset fail', err)
    out['error404'] = None
  return out


def load_sitemap_paths() -> list[str]:
  status, data, _ = fetch(f'{BASE}/sitemap.xml')
  if status != 200:
    raise RuntimeError('sitemap failed')
  text = decode_html(data)
  locs = re.findall(r'<loc>(?:<!\[CDATA\[)?(.*?)(?:\]\]>)?</loc>', text)
  paths: list[str] = []
  seen: set[str] = set()
  for loc in locs:
    loc = loc.strip()
    if not loc.startswith('http'):
      continue
    path = path_from_url(loc)
    if path in seen:
      continue
    seen.add(path)
    paths.append(path)
  return paths


def build_menu(categories: list[dict], subcategories: list[dict]) -> list[dict]:
  by_parent: dict[str, list[dict]] = {}
  for sub in subcategories:
    parent_id = str(sub.get('parentId') or '')
    by_parent.setdefault(parent_id, []).append({
      'path': sub['path'],
      'name': sub.get('h1') or sub.get('nameSlug') or sub['path'],
      'id': sub.get('id'),
    })
  menu = []
  for cat in sorted(categories, key=lambda c: c.get('h1') or c.get('path') or ''):
    menu.append({
      'path': cat['path'],
      'name': cat.get('h1') or cat.get('nameSlug') or cat['path'],
      'id': cat.get('id'),
      'children': by_parent.get(str(cat.get('id') or ''), []),
    })
  return menu


def main() -> None:
  CONTENT.mkdir(parents=True, exist_ok=True)
  log('Downloading brand assets...')
  brand = download_brand_assets()
  log(f'brand {brand}')

  log('Loading sitemap...')
  paths = load_sitemap_paths()
  log(f'unique paths {len(paths)}')

  # prioritize categories/pages first, then products
  paths_sorted = sorted(
    paths,
    key=lambda p: {
      'home': 0,
      'category': 1,
      'subcategory': 2,
      'page': 3,
      'product': 4,
    }.get(classify(p), 9),
  )

  results: list[dict] = []
  errors: list[dict] = []

  def job(path: str) -> dict:
    try:
      return scrape_page(path)
    except Exception as err:  # noqa: BLE001
      return {'path': path, 'kind': classify(path), 'status': 0, 'error': str(err)}

  log(f'Scraping {len(paths_sorted)} pages with {WORKERS} workers...')
  done = 0
  with ThreadPoolExecutor(max_workers=WORKERS) as pool:
    futures = {pool.submit(job, p): p for p in paths_sorted}
    for fut in as_completed(futures):
      item = fut.result()
      results.append(item)
      done += 1
      if item.get('error') or item.get('status') not in (200, None):
        if item.get('status') != 200:
          errors.append({'path': item.get('path'), 'status': item.get('status'), 'error': item.get('error')})
      if done % 25 == 0 or done == len(paths_sorted):
        log(f'  {done}/{len(paths_sorted)}')

  products = [r for r in results if r.get('kind') == 'product' and r.get('status') == 200]
  categories = [r for r in results if r.get('kind') == 'category' and r.get('status') == 200]
  subcategories = [r for r in results if r.get('kind') == 'subcategory' and r.get('status') == 200]
  pages = [r for r in results if r.get('kind') == 'page' and r.get('status') == 200]
  home = next((r for r in results if r.get('kind') == 'home' and r.get('status') == 200), None)

  # enrich product thumbs from category listings when missing image
  listing_thumbs: dict[str, str] = {}
  for cat in categories + subcategories:
    # re-fetch not needed; we only have product paths. Skip thumbs for now if missing.
    pass

  # ensure every product referenced by category exists; if missing from sitemap, scrape
  missing: set[str] = set()
  for cat in categories + subcategories:
    for p in cat.get('products') or []:
      if not any(x.get('path') == p for x in products):
        missing.add(p)
  if missing:
    log(f'Scraping missing products from listings: {len(missing)}')
    with ThreadPoolExecutor(max_workers=WORKERS) as pool:
      futures = {pool.submit(job, p): p for p in missing}
      for fut in as_completed(futures):
        item = fut.result()
        results.append(item)
        if item.get('kind') == 'product' and item.get('status') == 200:
          products.append(item)

  # rebuild products list unique by path (prefer first)
  by_path: dict[str, dict] = {}
  for p in products:
    by_path.setdefault(p['path'], p)
  # also index by lowercase for aliases
  aliases: dict[str, str] = {}
  for path in by_path:
    aliases[path.lower()] = path

  products = list(by_path.values())

  # attach subcategory/category names onto products when possible
  cat_by_id = {str(c.get('id')): c for c in categories}
  sub_by_id = {str(s.get('id')): s for s in subcategories}
  for p in products:
    cat = cat_by_id.get(str(p.get('categoryId') or ''))
    sub = sub_by_id.get(str(p.get('subcategoryId') or ''))
    p['categoryPath'] = cat['path'] if cat else (f"{p.get('categoryId')}_{p.get('categorySlug')}" if p.get('categoryId') else '')
    p['categoryName'] = (cat.get('h1') if cat else None) or (p.get('categorySlug') or '').replace('-', ' ')
    p['subcategoryPath'] = sub['path'] if sub else ''
    p['subcategoryName'] = (sub.get('h1') if sub else None) or (p.get('subcategorySlug') or '').replace('-', ' ')

  # rebuild category/subcategory product lists from scraped products
  for cat in categories:
    cat_id = str(cat.get('id') or '')
    cat['products'] = [p['path'] for p in products if str(p.get('categoryId') or '') == cat_id]
  for sub in subcategories:
    sub_id = str(sub.get('id') or '')
    linked = [p['path'] for p in products if str(p.get('subcategoryId') or '') == sub_id]
    if linked:
      sub['products'] = linked


  # contact page scrape
  contact = None
  try:
    contact = scrape_page('contato.asp')
    contact['kind'] = 'contact'
    contact['path'] = 'contato'
  except Exception as err:  # noqa: BLE001
    log(f'contact fail {err}')

  catalog = {
    'source': BASE,
    'scrapedAt': time.strftime('%Y-%m-%dT%H:%M:%SZ', time.gmtime()),
    'brand': brand,
    'site': {
      'name': 'Rei do Display',
      'tagline': 'Especializada em telas para celular',
      'description': 'Especializada em troca de vidros e telas para celular.',
      'email': 'contato@reidodisplay.com.br',
      'phone': '3130474797',
      'whatsapp': '553130474797',
      'whatsappBanner': '5531993983766',
      'address': 'Avenida do Contorno, 3701 - Santa Efigênia - MG',
      'cnpj': '12357814000167',
      'hours': 'Segunda a sexta, 09:00 às 18:00',
      'gtm': 'GTM-WSG5M5P',
      'ga': 'UA-143404253-1',
      'facebookPixel': '340740067010585',
    },
    'home': home,
    'menu': build_menu(categories, subcategories),
    'categories': categories,
    'subcategories': subcategories,
    'products': products,
    'pages': pages,
    'contact': contact,
    'aliases': aliases,
    'errors': errors,
    'stats': {
      'paths': len(paths),
      'products': len(products),
      'categories': len(categories),
      'subcategories': len(subcategories),
      'pages': len(pages),
      'errors': len(errors),
    },
  }

  out_path = CONTENT / 'catalog.json'
  out_path.write_text(json.dumps(catalog, ensure_ascii=False, indent=2), encoding='utf-8')
  log(f'Wrote {out_path}')
  log(json.dumps(catalog['stats'], indent=2))


if __name__ == '__main__':
  main()
