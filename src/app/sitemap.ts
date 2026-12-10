import type { MetadataRoute } from 'next'
import { allPublicPaths } from '@/lib/catalog'

export default function sitemap (): MetadataRoute.Sitemap {
  const base = 'https://www.reidodisplay.com.br'
  const paths = ['', 'contato', 'busca', ...allPublicPaths()]
  return paths.map((path) => ({
    url: path ? `${base}/${path}` : `${base}/`,
    changeFrequency: 'weekly',
    priority: path === '' ? 1 : 0.7,
  }))
}
