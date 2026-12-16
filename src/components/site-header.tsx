import Image from 'next/image'
import Link from 'next/link'
import type { MenuItem } from '@/lib/types'
import { HeaderSearch } from '@/components/header-search'
import { formatPhone, getSocialLinks, telHref } from '@/lib/contact'

export function SiteHeader ({
  siteName,
  tagline,
  phone,
  email,
  whatsappUrl,
  logo,
  menu,
  brand,
}: {
  siteName: string
  tagline: string
  phone: string
  email: string
  whatsappUrl: string
  logo: string
  menu: MenuItem[]
  brand: Record<string, string | null>
}) {
  const phoneLabel = formatPhone(phone)
  const phoneLink = telHref(phone)
  const socialLinks = getSocialLinks(brand)

  return (
    <header className='site-header'>
      <div className='site-header__top'>
        <div className='infotek-container site-header__top-inner'>
          <div className='site-header__top-left'>
            <a href={`mailto:${email}`} className='site-header__top-link'>
              <MailIcon />
              <span>{email}</span>
            </a>
            <a href={phoneLink} className='site-header__top-link'>
              <PhoneIcon />
              <span>{phoneLabel}</span>
            </a>
          </div>
          <nav aria-label='Redes sociais' className='site-header__top-right'>
            <span className='site-header__follow'>Siga-nos:</span>
            {socialLinks.map((item) => (
              <a
                key={item.key}
                href={item.href || undefined}
                target='_blank'
                rel='noreferrer'
                className='site-header__social'
                aria-label={item.label}
                title={item.label}
              >
                <SocialGlyph name={item.key} />
              </a>
            ))}
          </nav>
        </div>
      </div>

      <div className='site-header__bar'>
        <div className='infotek-container site-header__bar-inner'>
          <Link href='/' className='site-header__logo' title={siteName}>
            <Image
              src={logo}
              alt={siteName}
              width={198}
              height={72}
              className='site-header__logo-img'
              priority
            />
            <span className='sr-only'>
              {siteName}. {tagline}
            </span>
          </Link>

          <nav className='site-header__nav' aria-label='Menu principal'>
            <ul className='site-header__menu'>
              <li>
                <Link href='/' className='site-header__link'>
                  Início
                </Link>
              </li>
              {menu.map((item) => {
                const hasChildren = item.children.length > 0
                return (
                  <li key={item.path} className='site-header__item'>
                    <Link href={`/${item.path}`} className='site-header__link'>
                      {item.name}
                      {hasChildren ? (
                        <i className='site-header__chevron' aria-hidden>
                          ▾
                        </i>
                      ) : null}
                    </Link>
                    {hasChildren ? (
                      <ul className='site-header__dropdown'>
                        {item.children.map((child) => (
                          <li key={child.path}>
                            <Link
                              href={`/${child.path}`}
                              className='site-header__dropdown-link'
                            >
                              {child.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </li>
                )
              })}
              <li>
                <Link href='/contato' className='site-header__link'>
                  Contato
                </Link>
              </li>
            </ul>
          </nav>

          <div className='site-header__actions'>
            <HeaderSearch />
            <a
              href={whatsappUrl}
              target='_blank'
              rel='noreferrer'
              className='site-header__cta'
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}

function MailIcon () {
  return (
    <svg width='15' height='15' viewBox='0 0 24 24' fill='none' aria-hidden>
      <path
        d='M4 6h16v12H4V6Zm0 0 8 7 8-7'
        stroke='currentColor'
        strokeWidth='1.7'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  )
}

function PhoneIcon () {
  return (
    <svg width='15' height='15' viewBox='0 0 24 24' fill='none' aria-hidden>
      <path
        d='M7 3h3l1.5 4-2 1.5a12 12 0 0 0 5.5 5.5L16.5 12l4 1.5V17a2 2 0 0 1-2 2A15 15 0 0 1 5 6a2 2 0 0 1 2-2Z'
        stroke='currentColor'
        strokeWidth='1.7'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  )
}

function SocialGlyph ({ name }: { name: string }) {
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
