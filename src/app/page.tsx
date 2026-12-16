import { HomeHero } from '@/components/home-hero'
import { getCatalog, whatsappGeneralUrl } from '@/lib/catalog'

export default function HomePage () {
  const catalog = getCatalog()
  const site = catalog.site
  const heroImage = '/banners_images/fundo-do-site.jpg'
  const promoBanners = [
    ...(catalog.home?.banners || []).filter(
      (src) => !src.includes('logo-') && src !== heroImage,
    ),
  ]
  if (!promoBanners.includes('/banners_images/02.jpg')) {
    promoBanners.push('/banners_images/02.jpg')
  }
  const uniquePromos = [...new Set(promoBanners)]
  const whatsappUrl = whatsappGeneralUrl()

  return (
    <div className='space-y-0'>
      <HomeHero
        siteName={site.name}
        tagline={site.tagline || 'Especializada em telas para celular'}
        phone={site.phone}
        whatsappUrl={whatsappUrl}
        imageSrc={heroImage}
      />

      <div className='shop-width space-y-3 px-3 py-4 md:px-4'>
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
