import Image from 'next/image'
import Link from 'next/link'
import type { Catalog, MenuItem } from '@/lib/types'
import { WhatsappIcon } from '@/components/whatsapp-icon'
import { formatPhone, getSocialLinks, telHref } from '@/lib/contact'
import { formatNavLabel, getHeaderServices } from '@/lib/nav'

export function SiteFooter ({
  site,
  brand,
  pages,
  menu,
  whatsappUrl,
}: {
  site: Catalog['site']
  brand: Catalog['brand']
  pages: Array<{ path: string; h1: string }>
  menu: MenuItem[]
  whatsappUrl: string
}) {
  const phoneLabel = formatPhone(site.phone)
  const phoneLink = telHref(site.phone)
  const socialLinks = getSocialLinks(brand)
  const services = getHeaderServices(menu)
  const quickLinks = [
    { href: '/', label: 'Página inicial' },
    { href: '/contato', label: 'Fale conosco' },
    ...pages.slice(0, 5).map((page) => ({
      href: `/${page.path}`,
      label: formatNavLabel(page.h1 || page.path),
    })),
  ]

  return (
    <footer className='site-footer'>
      <div className='site-footer__cta'>
        <div className='infotek-container site-footer__cta-inner'>
          <div className='site-footer__cta-copy'>
            <h2 className='site-footer__cta-title'>
              Fale com a {site.name} e resolva sua tela hoje
            </h2>
            <p className='site-footer__cta-text'>
              Orçamento sob consulta pelo WhatsApp, com atendimento de{' '}
              {site.hours.toLowerCase()}.
            </p>
          </div>
          <a
            href={whatsappUrl}
            target='_blank'
            rel='noreferrer'
            className='theme-btn theme-btn--light'
          >
            Pedir orçamento
            <span aria-hidden>→</span>
          </a>
        </div>
      </div>

      <div className='site-footer__widgets'>
        <div className='infotek-container site-footer__grid'>
          <div className='site-footer__col'>
            {brand.logo ? (
              <Image
                src={brand.logo}
                alt={site.name}
                width={180}
                height={70}
                className='site-footer__logo'
              />
            ) : null}
            <p className='site-footer__about'>
              {site.description} CNPJ {site.cnpj}. Atendimento em{' '}
              {site.address}.
            </p>
            <div className='site-footer__socials'>
              {socialLinks.map((item) => (
                <a
                  key={item.key}
                  href={item.href || undefined}
                  target='_blank'
                  rel='noreferrer'
                  className='site-footer__social'
                  aria-label={item.label}
                  title={item.label}
                >
                  <FooterSocialGlyph name={item.key} />
                </a>
              ))}
            </div>
          </div>

          <div className='site-footer__col'>
            <h3 className='site-footer__heading'>Links rápidos</h3>
            <ul className='site-footer__list'>
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>
                    <span aria-hidden>›</span> {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className='site-footer__col'>
            <h3 className='site-footer__heading'>Serviços</h3>
            <ul className='site-footer__list'>
              {services.slice(0, 6).map((item) => (
                <li key={item.path}>
                  <Link href={`/${item.path}`}>
                    <span aria-hidden>›</span> {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className='site-footer__col'>
            <h3 className='site-footer__heading'>Contato</h3>
            <ul className='site-footer__contact'>
              <li>
                <span aria-hidden>📍</span>
                <span>{site.address}</span>
              </li>
              <li>
                <span aria-hidden>☎</span>
                <a href={phoneLink}>{phoneLabel}</a>
              </li>
              <li>
                <span aria-hidden>✉</span>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
            </ul>
            <a
              href={whatsappUrl}
              target='_blank'
              rel='noreferrer'
              className='theme-btn theme-btn--whatsapp site-footer__quote'
            >
              <WhatsappIcon size={20} className='wa-icon' />
              <span>Falar no WhatsApp</span>
              <span aria-hidden>→</span>
            </a>
          </div>
        </div>
      </div>

      <div className='site-footer__bottom'>
        <div className='infotek-container site-footer__bottom-inner'>
          <p className='m-0'>
            © {new Date().getFullYear()} {site.name}. Todos os direitos reservados.
          </p>
          <div className='site-footer__bottom-links'>
            <Link href='/contato'>Contato</Link>
            <Link href='/7~Quem-Somos'>Quem somos</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

function FooterSocialGlyph ({ name }: { name: string }) {
  if (name === 'facebook') {
    return (
      <svg width='14' height='14' viewBox='0 0 24 24' fill='currentColor' aria-hidden>
        <path d='M14 9h3V6h-3c-1.7 0-3 1.3-3 3v2H9v3h2v7h3v-7h2.5l.5-3H14V9Z' />
      </svg>
    )
  }
  if (name === 'instagram') {
    return (
      <svg width='14' height='14' viewBox='0 0 24 24' fill='none' aria-hidden>
        <rect x='3.5' y='3.5' width='17' height='17' rx='5' stroke='currentColor' strokeWidth='1.7' />
        <circle cx='12' cy='12' r='4' stroke='currentColor' strokeWidth='1.7' />
        <circle cx='17.2' cy='6.8' r='1' fill='currentColor' />
      </svg>
    )
  }
  return (
    <svg width='14' height='14' viewBox='0 0 24 24' fill='currentColor' aria-hidden>
      <path d='M10 15.5v-7l6 3.5-6 3.5Z' />
      <path
        d='M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v11a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 17.5v-11Z'
        fill='none'
        stroke='currentColor'
        strokeWidth='1.7'
      />
    </svg>
  )
}
