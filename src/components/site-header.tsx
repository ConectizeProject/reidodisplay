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
  address?: string
  hours?: string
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
      <div className='site-header__utility'>
        <div className='shop-width flex items-center justify-between gap-3 px-3 py-2.5 md:px-4'>
          <div className='flex min-w-0 flex-wrap items-center gap-x-4 gap-y-1 text-[0.78rem] text-white/85 md:text-[0.8125rem]'>
            <a
              href={`mailto:${email}`}
              className='inline-flex max-w-full items-center gap-2 hover:text-white'
            >
              <MailIcon />
              <span className='truncate'>{email}</span>
            </a>
            <a
              href={phoneLink}
              className='inline-flex items-center gap-2 hover:text-white'
            >
              <PhoneIcon />
              <span>{phoneLabel}</span>
            </a>
          </div>

          <nav
            aria-label='Redes sociais'
            className='flex shrink-0 items-center gap-2.5 text-white/90'
          >
            <span className='hidden text-[0.78rem] sm:inline'>Siga-nos:</span>
            {socialLinks.map((item) => (
              <a
                key={item.key}
                href={item.href || undefined}
                target='_blank'
                rel='noreferrer'
                className='site-header__social-icon'
                aria-label={item.label}
                title={item.label}
              >
                <SocialGlyph name={item.key} />
              </a>
            ))}
          </nav>
        </div>
      </div>

      <div className='site-header__main'>
        <div className='shop-width flex flex-col gap-2 px-3 py-3 md:flex-row md:items-center md:gap-4 md:px-4 md:py-0'>
          <div className='flex items-center justify-between gap-3 md:contents'>
            <Link
              href='/'
              className='inline-flex shrink-0 items-center gap-2'
              title={siteName}
            >
              <Image
                src={logo}
                alt={siteName}
                width={180}
                height={72}
                className='h-[48px] w-auto object-contain md:h-[58px]'
                priority
              />
              <span className='sr-only'>
                {siteName}. {tagline}
              </span>
            </Link>

            <div className='flex items-center gap-2 md:order-last md:ml-2'>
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

          <nav
            className='site-header__nav min-w-0 flex-1'
            aria-label='Categorias'
          >
            <ul className='site-header__menu-scroll flex items-stretch'>
              <li className='shrink-0'>
                <Link href='/' className='site-header__nav-link'>
                  Início
                </Link>
              </li>
              {menu.map((item) => {
                const hasChildren = item.children.length > 0
                return (
                  <li key={item.path} className='group relative shrink-0'>
                    <Link
                      href={`/${item.path}`}
                      className='site-header__nav-link'
                    >
                      <span>{item.name}</span>
                      {hasChildren ? (
                        <span className='site-header__chevron' aria-hidden>
                          ▾
                        </span>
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
              <li className='shrink-0'>
                <Link href='/contato' className='site-header__nav-link'>
                  Contato
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  )
}

function MailIcon () {
  return (
    <svg width='14' height='14' viewBox='0 0 24 24' fill='none' aria-hidden>
      <path
        d='M4 6h16v12H4V6Zm0 0 8 7 8-7'
        stroke='currentColor'
        strokeWidth='1.8'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  )
}

function PhoneIcon () {
  return (
    <svg width='14' height='14' viewBox='0 0 24 24' fill='none' aria-hidden>
      <path
        d='M7 3h3l1.5 4-2 1.5a12 12 0 0 0 5.5 5.5L16.5 12l4 1.5V17a2 2 0 0 1-2 2A15 15 0 0 1 5 6a2 2 0 0 1 2-2Z'
        stroke='currentColor'
        strokeWidth='1.8'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  )
}

function SocialGlyph ({ name }: { name: string }) {
  if (name === 'facebook') {
    return (
      <svg width='15' height='15' viewBox='0 0 24 24' fill='currentColor' aria-hidden>
        <path d='M14 9h3V6h-3c-1.7 0-3 1.3-3 3v2H9v3h2v7h3v-7h2.5l.5-3H14V9Z' />
      </svg>
    )
  }
  if (name === 'instagram') {
    return (
      <svg width='15' height='15' viewBox='0 0 24 24' fill='none' aria-hidden>
        <rect
          x='3.5'
          y='3.5'
          width='17'
          height='17'
          rx='5'
          stroke='currentColor'
          strokeWidth='1.8'
        />
        <circle cx='12' cy='12' r='4' stroke='currentColor' strokeWidth='1.8' />
        <circle cx='17.2' cy='6.8' r='1' fill='currentColor' />
      </svg>
    )
  }
  return (
    <svg width='15' height='15' viewBox='0 0 24 24' fill='currentColor' aria-hidden>
      <path d='M10 15.5v-7l6 3.5-6 3.5Z' />
      <path
        d='M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v11a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 17.5v-11Z'
        fill='none'
        stroke='currentColor'
        strokeWidth='1.8'
      />
    </svg>
  )
}
