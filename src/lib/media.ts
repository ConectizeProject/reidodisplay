export function mediaSrc (src: string | null | undefined, fallback = '/imagens_do_site/logos-site.png'): string {
  if (!src) return fallback
  if (src.startsWith('/')) return src
  try {
    const url = new URL(src)
    // encode pathname segments that may contain spaces
    url.pathname = url.pathname
      .split('/')
      .map((part) => encodeURIComponent(decodeURIComponent(part)))
      .join('/')
    return url.toString()
  } catch {
    return src
  }
}
