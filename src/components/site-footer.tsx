'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import type { Catalog } from '@/lib/types'
import { formatPhone, getSocialLinks, telHref } from '@/lib/contact'

export function SiteFooter ({
  site,
  brand,
  pages,
}: {
  site: Catalog['site']
  brand: Catalog['brand']
  pages: Array<{ path: string; h1: string }>
}) {
  const [email, setEmail] = useState('')
  const phoneLabel = formatPhone(site.phone)
  const phoneLink = telHref(site.phone)
  const socialLinks = getSocialLinks(brand)

  function openNewsletter () {
    const value = email.trim()
    if (!value) return
    const text = `Olá! Quero receber novidades da Rei do Display. Meu e-mail: ${value}`
    window.open(
      `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer',
    )
  }

  return (
    <footer className='site-footer text-[0.9375rem]'>
      <div className='site-footer__newsletter'>
        <div className='shop-width grid items-end gap-5 px-4 py-8 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]'>
          <div>
            <p className='type-brand m-0 text-[1.35rem] font-bold tracking-[0.04em] text-white uppercase'>
              Novidades no balcão
            </p>
            <p className='mt-2 max-w-[42ch] text-white/75'>
              Cadastre-se para receber ofertas e novidades exclusivas.
            </p>
          </div>
          <div className='flex flex-col gap-2 sm:flex-row'>
            <label className='sr-only' htmlFor='newsletter-email'>
              E-mail para novidades
            </label>
            <input
              id='newsletter-email'
              type='email'
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder='Digite seu e-mail'
              className='min-w-0 flex-1 border border-white/20 bg-white/10 px-3 py-2.5 text-white outline-none placeholder:text-white/55 focus:outline focus:outline-2 focus:outline-white/40 focus:outline-offset-2'
            />
            <button
              type='button'
              onClick={openNewsletter}
              className='site-footer__newsletter-btn border-0 bg-[var(--accent-warm)] px-5 py-2.5 type-brand text-[0.85rem] font-semibold tracking-[0.08em] text-[var(--brand-deep)] uppercase'
            >
              Cadastrar
            </button>
          </div>
        </div>
      </div>

      <div className='shop-width grid gap-10 px-4 py-10 md:grid-cols-3'>
        <div>
          {brand.logo ? (
            <Image
              src={brand.logo}
              alt={site.name}
              width={160}
              height={70}
              className='mb-4 h-14 w-auto object-contain brightness-0 invert'
            />
          ) : null}
          <p className='site-footer__brand-name m-0'>{site.name}</p>
          <p className='mt-2 text-white/65'>CNPJ {site.cnpj}</p>
          <p className='mt-3 text-white/90'>{site.address}</p>
          <p className='mt-1'>
            Telefone:{' '}
            <a href={phoneLink} className='font-semibold text-white hover:underline'>
              {phoneLabel}
            </a>
          </p>
          <p className='mt-1'>
            WhatsApp:{' '}
            <a
              href={`https://wa.me/${site.whatsapp}`}
              target='_blank'
              rel='noreferrer'
              className='font-semibold text-white hover:underline'
            >
              {phoneLabel}
            </a>
          </p>
          <p className='mt-1'>
            E-mail:{' '}
            <a href={`mailto:${site.email}`} className='hover:underline'>
              {site.email}
            </a>
          </p>
          <p className='mt-1 text-white/65'>Horário: {site.hours}</p>
          <div className='mt-5 flex flex-wrap items-center gap-3'>
            {socialLinks.map((item) => (
              <a
                key={item.key}
                href={item.href || undefined}
                target='_blank'
                rel='noreferrer'
                className='inline-flex items-center gap-2 rounded-sm bg-white/10 px-2.5 py-1.5 hover:bg-white/15'
                aria-label={item.label}
                title={item.label}
              >
                {item.icon ? (
                  <Image
                    src={item.icon}
                    alt=''
                    width={22}
                    height={22}
                    className='h-[22px] w-[22px] object-contain'
                  />
                ) : null}
                <span className='text-[0.8rem] font-semibold'>{item.label}</span>
              </a>
            ))}
          </div>
        </div>

        <div>
          <h2 className='type-brand mb-4 text-[0.95rem] font-bold tracking-[0.1em] text-[var(--accent-warm)] uppercase'>
            Institucional
          </h2>
          <ul className='space-y-2 text-white/85'>
            <li>
              <Link href='/'>Página Inicial</Link>
            </li>
            <li>
              <Link href='/contato'>Fale Conosco</Link>
            </li>
            {pages.slice(0, 6).map((page) => (
              <li key={page.path}>
                <Link href={`/${page.path}`}>{page.h1 || page.path}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className='type-brand mb-4 text-[0.95rem] font-bold tracking-[0.1em] text-[var(--accent-warm)] uppercase'>
            Antes de comprar
          </h2>
          <ul className='space-y-2 text-white/85'>
            {pages.map((page) => (
              <li key={`buy-${page.path}`}>
                <Link href={`/${page.path}`}>{page.h1 || page.path}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className='border-t border-white/10'>
        <div className='shop-width flex flex-col gap-2 px-4 py-4 text-[0.8rem] text-white/55 sm:flex-row sm:items-center sm:justify-between'>
          <p className='m-0'>
            © {new Date().getFullYear()} {site.name}. Todos os direitos reservados.
          </p>
          <p className='m-0'>{site.tagline}</p>
        </div>
      </div>
    </footer>
  )
}
