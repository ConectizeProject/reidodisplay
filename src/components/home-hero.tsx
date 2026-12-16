import Image from 'next/image'
import Link from 'next/link'
import { formatPhone, telHref } from '@/lib/contact'

const MARQUEE = [
  'Troca de vidro',
  'Display / Tela',
  'Face ID',
  'Reparo em placa',
  'Troca de bateria',
  'Conector de carga',
]

export function HomeHero ({
  siteName,
  tagline,
  description,
  phone,
  whatsappUrl,
  logo,
}: {
  siteName: string
  tagline: string
  description: string
  phone: string
  whatsappUrl: string
  logo: string
}) {
  const phoneLabel = formatPhone(phone)
  const phoneLink = telHref(phone)

  return (
    <>
      <section className='home-hero' aria-labelledby='home-hero-title'>
        <div className='home-hero__decor home-hero__decor--lines' aria-hidden />
        <div className='home-hero__decor home-hero__decor--dots' aria-hidden>
          <span className='dot dot--red' />
          <span className='dot dot--blue' />
          <span className='dot dot--purple' />
          <span className='dot dot--orange' />
          <span className='dot dot--cyan' />
        </div>

        <div className='infotek-container home-hero__grid'>
          <div className='home-hero__copy'>
            <p className='home-hero__eyebrow'>
              <span className='home-hero__eyebrow-pill' aria-hidden />
              Especialista em telas e vidros
            </p>
            <h1 id='home-hero-title' className='home-hero__title'>
              Excelência em telas para o seu sucesso
            </h1>
            <p className='home-hero__lead'>
              {description} Atendimento em Belo Horizonte com consulta rápida
              pelo WhatsApp.
            </p>
            <div className='home-hero__actions'>
              <a
                href={whatsappUrl}
                target='_blank'
                rel='noreferrer'
                className='theme-btn'
              >
                Falar no WhatsApp
                <span aria-hidden>→</span>
              </a>
              <a href={phoneLink} className='home-hero__video'>
                <span className='home-hero__play' aria-hidden>
                  <span className='home-hero__play-icon'>☎</span>
                </span>
                <span className='home-hero__video-label'>
                  Ligar {phoneLabel}
                  <i className='home-hero__squiggle' aria-hidden />
                </span>
              </a>
            </div>
          </div>

          <div className='home-hero__visual' aria-hidden>
            <div className='home-hero__mask'>
              <div className='home-hero__mesh' />
              <div className='home-hero__brand-card'>
                <Image
                  src={logo}
                  alt=''
                  width={280}
                  height={120}
                  className='home-hero__brand-logo'
                  priority
                />
                <p className='home-hero__brand-name'>{siteName}</p>
                <p className='home-hero__brand-tag'>{tagline}</p>
                <Link href='/contato' className='home-hero__brand-link'>
                  Contato →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className='home-marquee' aria-hidden>
        <div className='home-marquee__track'>
          {[...MARQUEE, ...MARQUEE, ...MARQUEE].map((item, index) => (
            <span key={`${item}-${index}`} className='home-marquee__item'>
              <span className='home-marquee__star'>✦</span>
              {item}
            </span>
          ))}
        </div>
      </div>
    </>
  )
}
