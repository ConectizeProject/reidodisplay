'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useId, useState } from 'react'
import type { MenuItem } from '@/lib/types'
import { SearchForm } from '@/components/search-form'

function formatPhone (phone: string) {
  const digits = phone.replace(/\D/g, '')
  if (digits.length === 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`
  }
  if (digits.length === 11) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`
  }
  return phone
}

export function SiteHeader ({
  siteName,
  phone,
  whatsappUrl,
  logo,
  menu,
}: {
  siteName: string
  phone: string
  whatsappUrl: string
  logo: string
  menu: MenuItem[]
}) {
  const [isOpen, setIsOpen] = useState(false)
  const menuId = useId()
  const phoneLabel = formatPhone(phone)

  return (
    <header className='site-header'>
      <div className='site-header__utility hidden md:block'>
        <div className='shop-width flex items-center justify-between gap-4 px-4 py-2 text-[0.8125rem] text-[var(--muted)]'>
          <p className='m-0'>
            <span className='type-brand text-[0.9rem] font-semibold tracking-[0.06em] text-[var(--brand)] uppercase'>
              {siteName}
            </span>
            <span className='mx-2 text-[var(--border)]' aria-hidden>
              ·
            </span>
            <a href={`tel:${phone}`} className='text-[var(--foreground)] hover:underline'>
              {phoneLabel}
            </a>
          </p>
          <nav aria-label='Atalhos' className='flex items-center gap-5'>
            <a
              href={whatsappUrl}
              target='_blank'
              rel='noreferrer'
              className='hover:underline'
            >
              WhatsApp
            </a>
            <Link href='/contato' className='hover:underline'>
              Contato
            </Link>
          </nav>
        </div>
      </div>

      <div className='shop-width px-4 py-4 md:py-5'>
        <div className='grid items-center gap-4 md:grid-cols-[minmax(0,220px)_minmax(0,1fr)_minmax(0,200px)]'>
          <Link
            href='/'
            className='inline-flex flex-col items-center gap-1 justify-self-center md:items-start md:justify-self-start'
            title={siteName}
          >
            <Image
              src={logo}
              alt={siteName}
              width={210}
              height={90}
              className='h-[72px] w-auto object-contain md:h-[88px]'
              priority
            />
            <span className='site-header__brand-mark text-[0.7rem] md:sr-only'>
              {siteName}
            </span>
          </Link>

          <SearchForm />

          <a
            href={whatsappUrl}
            target='_blank'
            rel='noreferrer'
            className='hidden flex-col items-end justify-center gap-0.5 text-right md:flex'
          >
            <span className='type-brand text-[0.7rem] font-semibold tracking-[0.12em] text-[var(--muted)] uppercase'>
              Fale conosco
            </span>
            <span className='text-[0.95rem] font-semibold text-[var(--foreground)]'>
              Sob consulta
            </span>
            <span className='mt-1 inline-flex items-center gap-1.5 text-[0.8125rem] font-semibold text-[var(--accent-contact-ink)]'>
              <span
                className='inline-block h-2 w-2 bg-[var(--whatsapp)]'
                aria-hidden
              />
              WhatsApp
            </span>
          </a>
        </div>
      </div>

      <nav className='site-header__nav' aria-label='Categorias'>
        <div className='shop-width px-2 md:px-3'>
          <div className='md:hidden'>
            <button
              type='button'
              className='flex w-full items-center justify-between px-3 py-3 type-brand text-[0.95rem] font-semibold tracking-[0.08em] uppercase'
              aria-expanded={isOpen}
              aria-controls={menuId}
              onClick={() => setIsOpen((value) => !value)}
            >
              <span>Todas as categorias</span>
              <span aria-hidden className='text-lg leading-none'>
                {isOpen ? '−' : '+'}
              </span>
            </button>
          </div>

          <div
            id={menuId}
            className='site-header__menu-panel'
            data-open={isOpen}
          >
            <ul className='flex flex-col md:flex-row md:flex-wrap md:items-stretch md:justify-center'>
              <li className='group relative hidden md:block'>
                <span className='flex cursor-default items-center gap-2 px-3 py-3 type-brand text-[0.8125rem] font-semibold tracking-[0.08em] uppercase opacity-90'>
                  Categorias
                </span>
                <ul className='site-header__dropdown absolute left-0 z-30 hidden min-w-[240px] py-2 group-hover:block group-focus-within:block'>
                  {menu.map((item) => (
                    <li key={`all-${item.path}`}>
                      <Link
                        href={`/${item.path}`}
                        className='site-header__nav-link block px-4 py-2 text-[0.875rem]'
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>

              {menu.map((item) => (
                <li
                  key={item.path}
                  className='group relative border-t border-white/10 md:border-t-0'
                >
                  <Link
                    href={`/${item.path}`}
                    className='site-header__nav-link block px-2.5 py-2.5 type-brand text-[0.75rem] font-semibold tracking-[0.04em] uppercase md:py-3'
                    onClick={() => setIsOpen(false)}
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
            </ul>
          </div>
        </div>
      </nav>
    </header>
  )
}
