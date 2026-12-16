import Image from 'next/image'
import Link from 'next/link'
import type { MenuItem } from '@/lib/types'
import { SearchForm } from '@/components/search-form'
import { formatPhone, getSocialLinks, telHref } from '@/lib/contact'

export function SiteHeader ({
  siteName,
  tagline,
  phone,
  email,
  address,
  hours,
  whatsappUrl,
  logo,
  menu,
  brand,
}: {
  siteName: string
  tagline: string
  phone: string
  email: string
  address: string
  hours: string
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
        <div className='shop-width flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-3 py-2 text-[0.75rem] text-white/85 md:px-4 md:text-[0.8125rem]'>
          <p className='m-0 flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1'>
            <span className='truncate'>{address}</span>
            <span className='hidden text-white/35 sm:inline' aria-hidden>
              |
            </span>
            <span className='hidden sm:inline'>{hours}</span>
            <span className='hidden text-white/35 md:inline' aria-hidden>
              |
            </span>
            <a
              href={`mailto:${email}`}
              className='hidden hover:text-white hover:underline md:inline'
            >
              {email}
            </a>
          </p>
          <nav aria-label='Redes sociais' className='flex items-center gap-3'>
            {socialLinks.map((item) => (
              <a
                key={item.key}
                href={item.href || undefined}
                target='_blank'
                rel='noreferrer'
                className='font-semibold tracking-wide text-white/90 hover:text-white hover:underline'
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </div>

      <div className='site-header__main shop-width px-3 py-3 md:px-4 md:py-4'>
        <div className='grid items-center gap-3 md:grid-cols-[minmax(0,200px)_minmax(0,1fr)_minmax(0,220px)] md:gap-5'>
          <Link
            href='/'
            className='inline-flex flex-col items-start gap-0.5 justify-self-start'
            title={siteName}
          >
            <Image
              src={logo}
              alt={siteName}
              width={210}
              height={90}
              className='h-[56px] w-auto object-contain md:h-[78px]'
              priority
            />
            <span className='site-header__brand-mark text-[0.68rem] md:text-[0.72rem]'>
              {siteName}
            </span>
            <span className='sr-only'>{tagline}</span>
          </Link>

          <SearchForm />

          <div className='flex items-center justify-between gap-3 md:flex-col md:items-end md:justify-center md:gap-0.5 md:text-right'>
            <div>
              <p className='type-brand m-0 text-[0.68rem] font-semibold tracking-[0.12em] text-[var(--muted)] uppercase'>
                Atendimento
              </p>
              <a
                href={phoneLink}
                className='type-brand text-[1.05rem] font-bold tracking-[0.02em] text-[var(--brand)] hover:underline md:text-[1.15rem]'
              >
                {phoneLabel}
              </a>
            </div>
            <a
              href={whatsappUrl}
              target='_blank'
              rel='noreferrer'
              className='inline-flex items-center gap-1.5 bg-[var(--whatsapp)] px-3 py-2 text-[0.78rem] font-semibold text-white transition-[filter] duration-150 hover:brightness-95 md:mt-2'
            >
              <span
                className='inline-block h-2 w-2 bg-white'
                aria-hidden
              />
              WhatsApp
            </a>
          </div>
        </div>
      </div>

      <nav className='site-header__nav' aria-label='Categorias'>
        <div className='shop-width px-0 md:px-2'>
          <ul className='site-header__menu-scroll flex items-stretch'>
            {menu.map((item) => (
              <li key={item.path} className='group relative shrink-0'>
                <Link
                  href={`/${item.path}`}
                  className='site-header__nav-link block whitespace-nowrap px-3 py-2.5 type-brand text-[0.72rem] font-semibold tracking-[0.04em] uppercase md:px-3.5 md:py-3 md:text-[0.75rem]'
                >
                  {item.name}
                </Link>
                {item.children.length > 0 ? (
                  <ul className='site-header__dropdown absolute left-0 z-30 hidden min-w-[220px] py-2 group-hover:block group-focus-within:block'>
                    {item.children.map((child) => (
                      <li key={child.path}>
                        <Link
                          href={`/${child.path}`}
                          className='site-header__nav-link block px-4 py-2 text-[0.875rem] font-normal normal-case tracking-normal'
                        >
                          {child.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
            <li className='shrink-0'>
              <Link
                href='/contato'
                className='site-header__nav-link block whitespace-nowrap px-3 py-2.5 type-brand text-[0.72rem] font-semibold tracking-[0.04em] uppercase md:px-3.5 md:py-3 md:text-[0.75rem]'
              >
                Contato
              </Link>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  )
}
