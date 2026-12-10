'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import type { MenuItem } from '@/lib/types'
import { SearchForm } from '@/components/search-form'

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

  return (
    <header className='bg-[#e5e5e5]'>
      <div className='hidden border-b border-[#ddd] bg-white md:block'>
        <div className='shop-width flex items-center justify-between px-4 py-2 text-[13px] text-[#333]'>
          <div>
            {siteName}{' '}
            <a href={`tel:${phone}`} className='ml-2 hover:underline'>
              {phone}
            </a>
          </div>
          <div className='flex gap-4'>
            <a href={whatsappUrl} target='_blank' rel='noreferrer' className='hover:underline'>
              WhatsApp
            </a>
            <Link href='/contato' className='hover:underline'>
              Contato
            </Link>
          </div>
        </div>
      </div>

      <div className='bg-[#e5e5e5]'>
        <div className='shop-width px-4 py-3'>
          <div className='grid items-center gap-3 md:grid-cols-[210px_1fr_180px]'>
            <Link href='/' className='inline-flex justify-center md:justify-start' title={siteName}>
              <Image
                src={logo}
                alt={siteName}
                width={210}
                height={90}
                className='h-[70px] w-auto object-contain md:h-[90px]'
                priority
              />
            </Link>

            <div className='w-full'>
              <SearchForm />
            </div>

            <a
              href={whatsappUrl}
              target='_blank'
              rel='noreferrer'
              className='hidden items-center justify-end gap-2 text-[13px] text-[#333] md:flex'
            >
              <span className='flex h-9 w-9 items-center justify-center rounded-full bg-[#25d366] text-sm font-bold text-white'>
                WA
              </span>
              <span className='text-left leading-tight'>
                <span className='block'>Fale Conosco</span>
                <span className='block font-semibold'>Sob Consulta</span>
              </span>
            </a>
          </div>
        </div>
      </div>

      <nav className='bg-[var(--nav)] text-white' aria-label='Categorias'>
        <div className='shop-width px-2'>
          <div className='flex items-center md:hidden'>
            <button
              type='button'
              className='flex w-full items-center justify-between px-3 py-3 text-sm font-semibold uppercase'
              onClick={() => setIsOpen((value) => !value)}
            >
              <span>Todas Categorias</span>
              <span aria-hidden>{isOpen ? '▴' : '▾'}</span>
            </button>
          </div>

          <ul
            className={`${isOpen ? 'flex' : 'hidden'} flex-col md:flex md:flex-row md:flex-wrap md:items-stretch md:justify-center`}
          >
            <li className='group relative hidden md:block'>
              <span className='flex cursor-default items-center gap-2 px-3 py-3 text-[13px] font-semibold uppercase tracking-[0.02em]'>
                ☰ Todas Categorias ▾
              </span>
              <ul className='absolute left-0 z-30 hidden min-w-[240px] bg-[var(--nav)] py-2 shadow-lg group-hover:block'>
                {menu.map((item) => (
                  <li key={`all-${item.path}`}>
                    <Link
                      href={`/${item.path}`}
                      className='block px-4 py-2 text-[13px] uppercase hover:bg-[#003a7a]'
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>

            {menu.map((item) => (
              <li key={item.path} className='group relative border-t border-white/10 md:border-t-0'>
                <Link
                  href={`/${item.path}`}
                  className='block px-3 py-3 text-[13px] font-semibold uppercase tracking-[0.02em] hover:bg-[#003a7a]'
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </Link>
                {item.children.length > 0 ? (
                  <ul className='absolute left-0 z-30 hidden min-w-[220px] bg-[var(--nav)] py-2 shadow-lg group-hover:block'>
                    {item.children.map((child) => (
                      <li key={child.path}>
                        <Link
                          href={`/${child.path}`}
                          className='block px-4 py-2 text-[13px] normal-case hover:bg-[#003a7a]'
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
      </nav>
    </header>
  )
}
