import { getCatalog } from '@/lib/catalog'

export default function HomePage () {
  const catalog = getCatalog()
  const banners = [
    '/banners_images/fundo-do-site.jpg',
    ...(catalog.home?.banners || []).filter((src) => !src.includes('logo-')),
  ]
  if (!banners.includes('/banners_images/02.jpg')) {
    banners.push('/banners_images/02.jpg')
  }
  const uniqueBanners = [...new Set(banners)]
  const whatsappBanner = `https://wa.me/${catalog.site.whatsappBanner}?text=${encodeURIComponent('Olá, vim pelo site da Rei do Display')}`

  return (
    <div className='space-y-3'>
      {uniqueBanners.map((src) => {
        const isPromo = src.includes('02.jpg')
        const image = (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={src}
            alt={catalog.site.name}
            className='mx-auto block h-auto w-full max-w-full'
          />
        )
        return (
          <div key={src} className='overflow-hidden bg-white'>
            {isPromo ? (
              <a href={whatsappBanner} target='_blank' rel='noreferrer' title='Fale conosco'>
                {image}
              </a>
            ) : (
              image
            )}
          </div>
        )
      })}
    </div>
  )
}
