import { formatPhone, telHref } from '@/lib/contact'

export function HomeHero ({
  siteName,
  tagline,
  phone,
  whatsappUrl,
  imageSrc,
}: {
  siteName: string
  tagline: string
  phone: string
  whatsappUrl: string
  imageSrc: string
}) {
  const phoneLabel = formatPhone(phone)
  const phoneLink = telHref(phone)

  return (
    <section className='home-hero' aria-labelledby='home-hero-title'>
      <div
        className='home-hero__media'
        style={{ backgroundImage: `url(${imageSrc})` }}
        role='img'
        aria-label={`${siteName} — bancada de assistência técnica`}
      />
      <div className='home-hero__veil' aria-hidden />
      <div className='home-hero__content shop-width'>
        <p className='home-hero__brand type-brand'>{siteName}</p>
        <h1 id='home-hero-title' className='home-hero__title type-brand'>
          {tagline}
        </h1>
        <p className='home-hero__lead'>
          Troca de vidro, display, Face ID e peças sob consulta — atendimento rápido
          pelo WhatsApp.
        </p>
        <div className='home-hero__actions'>
          <a
            href={whatsappUrl}
            target='_blank'
            rel='noreferrer'
            className='home-hero__cta home-hero__cta--primary'
          >
            Falar no WhatsApp
          </a>
          <a href={phoneLink} className='home-hero__cta home-hero__cta--ghost'>
            Ligar {phoneLabel}
          </a>
        </div>
      </div>
    </section>
  )
}
