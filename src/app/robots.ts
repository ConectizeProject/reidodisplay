import type { MetadataRoute } from 'next'

export default function robots (): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: [
        '/*~~~*/',
        '/cesta.asp',
        '/busca.asp',
        '/checkout.asp',
        '/honeypot_alerta.asp',
      ],
    },
    sitemap: 'https://www.reidodisplay.com.br/sitemap.xml',
    host: 'https://www.reidodisplay.com.br',
  }
}
