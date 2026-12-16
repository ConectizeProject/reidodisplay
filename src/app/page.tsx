import { HomeHero } from '@/components/home-hero'
import { getBrand, getCatalog, whatsappGeneralUrl } from '@/lib/catalog'

export default function HomePage () {
  const catalog = getCatalog()
  const site = catalog.site
  const brand = getBrand()
  const whatsappUrl = whatsappGeneralUrl()
  const promoBanners = [
    ...(catalog.home?.banners || []).filter((src) => !src.includes('logo-')),
  ].filter((src) => src !== '/banners_images/fundo-do-site.jpg')
  if (!promoBanners.includes('/banners_images/02.jpg')) {
    promoBanners.push('/banners_images/02.jpg')
  }
  const uniquePromos = [...new Set(promoBanners)]

  return (
    <div>
      <HomeHero
        siteName={site.name}
        tagline={site.tagline || 'Especializada em telas para celular'}
        description={site.description}
        phone={site.phone}
        whatsappUrl={whatsappUrl}
        logo={brand.logo || '/imagens_do_site/logos-site.png'}
      />

      <div className='infotek-container home-promos'>
        {uniquePromos.map((src) => {
          const isPromo = src.includes('02.jpg')
          const image = (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={src}
              alt={isPromo ? 'Fale conosco no WhatsApp' : site.name}
              className='mx-auto block h-auto w-full max-w-full'
            />
          )
          return (
            <div key={src} className='overflow-hidden bg-white'>
              {isPromo ? (
                <a
                  href={whatsappUrl}
                  target='_blank'
                  rel='noreferrer'
                  title='Fale conosco'
                >
                  {image}
                </a>
              ) : (
                image
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
