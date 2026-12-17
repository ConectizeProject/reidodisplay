'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useId, useRef, useState } from 'react'
import type { MenuItem } from '@/lib/types'
import { HeaderSearch } from '@/components/header-search'
import { WhatsappIcon } from '@/components/whatsapp-icon'
import { formatPhone, getSocialLinks, telHref } from '@/lib/contact'
import { getHeaderServices } from '@/lib/nav'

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
  const services = getHeaderServices(menu)
  const [isServicesOpen, setIsServicesOpen] = useState(false)
  const servicesId = useId()
  const servicesRef = useRef<HTMLLIElement>(null)

  useEffect(() => {
    function onPointerDown (event: MouseEvent) {
      if (!servicesRef.current?.contains(event.target as Node)) {
        setIsServicesOpen(false)
      }
    }
    function onKeyDown (event: KeyboardEvent) {
      if (event.key === 'Escape') setIsServicesOpen(false)
    }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [])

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
              <li
                ref={servicesRef}
                className='site-header__item site-header__item--services'
                data-open={isServicesOpen}
                onMouseEnter={() => {
                  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
                    setIsServicesOpen(true)
                  }
                }}
                onMouseLeave={() => {
                  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
                    setIsServicesOpen(false)
                  }
                }}
              >
                <button
                  type='button'
                  className='site-header__link site-header__link--button'
                  aria-expanded={isServicesOpen}
                  aria-controls={servicesId}
                  onClick={() => {
                    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches
                    if (canHover) {
                      setIsServicesOpen(true)
                      return
                    }
                    setIsServicesOpen((value) => !value)
                  }}
                >
                  Serviços
                  <ChevronIcon />
                </button>
                <div
                  id={servicesId}
                  className='site-header__mega'
                  hidden={!isServicesOpen}
                >
                  <ul className='site-header__mega-list'>
                    {services.map((item) => (
                      <li key={item.path} className='site-header__mega-item'>
                        <Link
                          href={`/${item.path}`}
                          className='site-header__mega-title'
                          onClick={() => setIsServicesOpen(false)}
                        >
                          {item.name}
                        </Link>
                        {item.children.length > 0 ? (
                          <ul className='site-header__mega-children'>
                            {item.children.map((child) => (
                              <li key={child.path}>
                                <Link
                                  href={`/${child.path}`}
                                  className='site-header__mega-child'
                                  onClick={() => setIsServicesOpen(false)}
                                >
                                  {child.name}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        ) : null}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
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
              className='site-header__cta site-header__cta--whatsapp'
            >
              <WhatsappIcon size={18} className='wa-icon' />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}

function ChevronIcon () {
  return (
    <svg
      className='site-header__chevron'
      width='14'
      height='14'
      viewBox='0 0 24 24'
      fill='none'
      aria-hidden
    >
      <path
        d='M6 9l6 6 6-6'
        stroke='currentColor'
        strokeWidth='2.4'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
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
