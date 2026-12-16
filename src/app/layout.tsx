import type { Metadata } from 'next'
import { Saira_Condensed, Source_Sans_3 } from 'next/font/google'
import { Analytics } from '@/components/analytics'
import { FloatingContacts } from '@/components/floating-contacts'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { getBrand, getCatalog, getMenu, getSite, whatsappGeneralUrl } from '@/lib/catalog'
import './globals.css'

const sairaCondensed = Saira_Condensed({
  subsets: ['latin'],
  weight: ['600', '700'],
  display: 'swap',
  variable: '--font-display',
})

const sourceSans = Source_Sans_3({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  display: 'swap',
  variable: '--font-body',
})

export async function generateMetadata (): Promise<Metadata> {
  const site = getSite()
  const brand = getBrand()
  return {
    metadataBase: new URL('https://www.reidodisplay.com.br'),
    title: {
      default: `${site.name} - ${site.tagline}`,
      template: `%s | ${site.name}`,
    },
    description: site.description,
    icons: {
      icon: brand.favicon || '/imagens_do_site/favicon.ico',
      apple: brand.appleTouch || '/imagens_do_site/apple-touch-icon.png',
    },
    openGraph: {
      title: site.name,
      description: site.description,
      url: 'https://www.reidodisplay.com.br',
      siteName: site.name,
      locale: 'pt_BR',
      type: 'website',
      images: [
        {
          url: brand.logo || '/imagens_do_site/logos-site.png',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: site.name,
      description: site.description,
      images: [brand.logo || '/imagens_do_site/logos-site.png'],
    },
    other: {
      'theme-color': '#002b5e',
    },
  }
}

export default function RootLayout ({ children }: LayoutProps<'/'>) {
  const catalog = getCatalog()
  const brand = getBrand()
  const site = getSite()
  const institutional = catalog.pages
    .filter((page) => page.h1)
    .map((page) => ({ path: page.path, h1: page.h1 }))

  return (
    <html lang='pt-BR' className={`${sairaCondensed.variable} ${sourceSans.variable}`}>
      <body className={`${sourceSans.className} flex min-h-full flex-col antialiased`}>
        <Analytics />
        <SiteHeader
          siteName={site.name}
          tagline={site.tagline}
          phone={site.phone}
          email={site.email}
          address={site.address}
          hours={site.hours}
          whatsappUrl={whatsappGeneralUrl()}
          logo={brand.logo || '/imagens_do_site/logos-site.png'}
          menu={getMenu()}
          brand={brand}
        />
        <main className='w-full flex-1'>{children}</main>
        <SiteFooter site={catalog.site} brand={catalog.brand} pages={institutional} />
        <FloatingContacts />
      </body>
    </html>
  )
}
