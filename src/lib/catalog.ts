import { readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import type {
  Catalog,
  CatalogCategory,
  CatalogPage,
  CatalogProduct,
  MenuItem,
} from '@/lib/types'

let cached: Catalog | null = null
let cachedMtime = 0

export function getCatalog (): Catalog {
  const filePath = join(process.cwd(), 'content', 'catalog.json')
  const mtime = statSync(filePath).mtimeMs
  if (cached && cachedMtime === mtime) return cached
  const raw = readFileSync(filePath, 'utf8')
  cached = JSON.parse(raw) as Catalog
  cachedMtime = mtime
  return cached
}

export function getSite () {
  return getCatalog().site
}

export function getBrand () {
  return getCatalog().brand
}

export function getMenu (): MenuItem[] {
  return getCatalog().menu
}

export function resolvePath (rawPath: string): string {
  const catalog = getCatalog()
  const cleaned = decodeURIComponent(rawPath).replace(/^\/+/, '')
  if (!cleaned) return ''
  if (catalog.aliases[cleaned]) return catalog.aliases[cleaned]
  if (catalog.aliases[cleaned.toLowerCase()]) {
    return catalog.aliases[cleaned.toLowerCase()]
  }
  return cleaned
}

export function findProduct (path: string): CatalogProduct | undefined {
  const resolved = resolvePath(path)
  return getCatalog().products.find((item) => item.path === resolved)
}

export function findCategory (path: string): CatalogCategory | undefined {
  const resolved = resolvePath(path)
  return (
    getCatalog().categories.find((item) => item.path === resolved) ||
    getCatalog().subcategories.find((item) => item.path === resolved)
  )
}

export function findPage (path: string): CatalogPage | undefined {
  const resolved = resolvePath(path)
  return getCatalog().pages.find((item) => item.path === resolved)
}

export function getProductById (id: string): CatalogProduct | undefined {
  return getCatalog().products.find((item) => String(item.id) === String(id))
}

export function getProductsByPaths (paths: string[]): CatalogProduct[] {
  const catalog = getCatalog()
  const byPath = new Map(catalog.products.map((item) => [item.path, item]))
  const byLower = new Map(
    catalog.products.map((item) => [item.path.toLowerCase(), item]),
  )
  const out: CatalogProduct[] = []
  for (const path of paths) {
    const item = byPath.get(path) || byLower.get(path.toLowerCase())
    if (item) out.push(item)
  }
  return out
}

export function searchProducts (query: string): CatalogProduct[] {
  const q = query.trim().toLowerCase()
  if (!q) return []
  const tokens = q.split(/\s+/).filter(Boolean)
  return getCatalog().products.filter((product) => {
    const hay = [
      product.h1,
      product.title,
      product.categoryName,
      product.subcategoryName,
      product.path,
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase()
    return tokens.every((token) => hay.includes(token))
  })
}

export function sortProducts (
  products: CatalogProduct[],
  order: string | undefined,
): CatalogProduct[] {
  const sorted = [...products]
  if (order === 'prodza') {
    sorted.sort((a, b) => (b.h1 || '').localeCompare(a.h1 || '', 'pt-BR'))
  } else {
    sorted.sort((a, b) => (a.h1 || '').localeCompare(b.h1 || '', 'pt-BR'))
  }
  return sorted
}

export function whatsappProductUrl (productName: string): string {
  const site = getSite()
  const text = `Oi! Visitei a loja Rei do Display e gostaria de consultar o produto: ${productName}`
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`
}

export function whatsappGeneralUrl (message?: string): string {
  const site = getSite()
  const text = message || 'Olá, vim pelo site da Rei do Display'
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`
}

export function allPublicPaths (): string[] {
  const catalog = getCatalog()
  const paths = [
    ...catalog.categories.map((item) => item.path),
    ...catalog.subcategories.map((item) => item.path),
    ...catalog.products.map((item) => item.path),
    ...catalog.pages.map((item) => item.path),
  ]
  return [...new Set(paths.filter(Boolean))]
}
