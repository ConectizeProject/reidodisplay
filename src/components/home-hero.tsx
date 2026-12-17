import Image from 'next/image'
import { formatPhone, telHref } from '@/lib/contact'
import { WhatsappIcon } from '@/components/whatsapp-icon'

const MARQUEE = [
  'Troca de vidro',
  'Display / Tela',
  'Face ID',
  'Reparo em placa',
  'Troca de bateria',
  'Conector de carga',
]

export function HomeHero ({
  description,
  phone,
  whatsappUrl,
}: {
  siteName?: string
  tagline?: string
  description: string
  phone: string
  whatsappUrl: string
  logo?: string
}) {
  const phoneLabel = formatPhone(phone)
  const phoneLink = telHref(phone)

  return (
    <>
      <section className='home-hero' aria-labelledby='home-hero-title'>
        <div className='home-hero__bg' aria-hidden />
        <div className='home-hero__mask-panel' aria-hidden />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src='/hero/mask-shape.png'
          alt=''
          className='home-hero__mask-img'
          aria-hidden
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src='/hero/line-shape.png'
          alt=''
          className='home-hero__shape home-hero__shape--line'
          aria-hidden
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src='/hero/dot-shape.png'
          alt=''
          className='home-hero__shape home-hero__shape--dot'
          aria-hidden
        />

        <div className='infotek-container home-hero__grid'>
          <div className='home-hero__copy'>
            <p className='home-hero__eyebrow'>
              <span className='home-hero__eyebrow-pill' aria-hidden />
              Especialista em telas e vidros
            </p>
            <h1 id='home-hero-title' className='home-hero__title'>
              Excelência em assistência técnica para o seu celular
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
                className='theme-btn theme-btn--whatsapp'
              >
                <WhatsappIcon size={20} className='wa-icon' />
                <span>Falar no WhatsApp</span>
                <span aria-hidden>→</span>
              </a>
              <a href={phoneLink} className='home-hero__video'>
                <span className='home-hero__play' aria-hidden>
                  <span className='home-hero__play-icon'>☎</span>
                </span>
                <span className='home-hero__video-label'>
                  <span className='home-hero__video-prefix'>Ligar </span>
                  {phoneLabel}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src='/hero/frame.png'
                    alt=''
                    className='home-hero__frame'
                    aria-hidden
                  />
                </span>
              </a>
            </div>
          </div>

          <div className='home-hero__visual'>
            <Image
              src='/hero/hero-man.png'
              alt='Técnico especialista em assistência de celulares'
              width={518}
              height={786}
              className='home-hero__man'
              priority
            />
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
