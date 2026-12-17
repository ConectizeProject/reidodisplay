import { HomeHero } from '@/components/home-hero'
import { getCatalog, whatsappGeneralUrl } from '@/lib/catalog'

export default function HomePage () {
  const catalog = getCatalog()
  const site = catalog.site
  const whatsappUrl = whatsappGeneralUrl()
  const promoBanners = [
    ...(catalog.home?.banners || []).filter((src) => !src.includes('logo-')),
  ]
  if (!promoBanners.includes('/banners_images/02.jpg')) {
    promoBanners.push('/banners_images/02.jpg')
  }
  if (!promoBanners.includes('/banners_images/fundo-do-site.jpg')) {
    promoBanners.push('/banners_images/fundo-do-site.jpg')
  }
  const uniquePromos = [...new Set(promoBanners)]

  return (
    <div>
      <HomeHero
        description={site.description}
        phone={site.phone}
        whatsappUrl={whatsappUrl}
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
