'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import type { Catalog } from '@/lib/types'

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
      <div className='border-b border-[var(--border)]'>
        <div className='shop-width grid items-end gap-5 px-4 py-8 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]'>
          <div>
            <p className='type-brand m-0 text-[1.35rem] font-bold tracking-[0.04em] text-[var(--brand)] uppercase'>
              Novidades no balcão
            </p>
            <p className='mt-2 max-w-[42ch] text-[var(--muted)]'>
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
              className='min-w-0 flex-1 border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5 text-[var(--foreground)] outline-none focus:outline focus:outline-2 focus:outline-[color-mix(in_oklch,var(--brand)_40%,transparent)] focus:outline-offset-2'
            />
            <button
              type='button'
              onClick={openNewsletter}
              className='site-footer__newsletter-btn border-0 bg-[var(--brand)] px-5 py-2.5 type-brand text-[0.85rem] font-semibold tracking-[0.08em] text-[var(--nav-text)] uppercase'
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
              className='mb-4 h-14 w-auto object-contain'
            />
          ) : null}
          <p className='site-footer__brand-name m-0'>{site.name}</p>
          <p className='mt-2 text-[var(--muted)]'>CNPJ {site.cnpj}</p>
          <p className='mt-3'>{site.address}</p>
          <p className='mt-1'>
            Telefone:{' '}
            <a href={`tel:${site.phone}`} className='font-semibold'>
              {site.phone}
            </a>
          </p>
          <p className='mt-1'>
            E-mail:{' '}
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
          <p className='mt-1 text-[var(--muted)]'>Horário: {site.hours}</p>
          <div className='mt-5 flex flex-wrap items-center gap-3'>
            {brand.facebook ? (
              <Image src={brand.facebook} alt='Facebook' width={32} height={32} />
            ) : null}
            {brand.instagram ? (
              <Image src={brand.instagram} alt='Instagram' width={32} height={32} />
            ) : null}
            {brand.youtube ? (
              <Image src={brand.youtube} alt='Youtube' width={32} height={32} />
            ) : null}
          </div>
          {brand.pagamento ? (
            <div className='mt-5'>
              <p className='mb-2 type-brand text-[0.8rem] font-semibold tracking-[0.08em] text-[var(--muted)] uppercase'>
                Meios de pagamento
              </p>
              <Image
                src={brand.pagamento}
                alt='Formas de pagamento'
                width={280}
                height={40}
                className='h-10 w-auto max-w-full object-contain'
              />
            </div>
          ) : null}
        </div>

        <div>
          <h2 className='type-brand mb-4 text-[0.95rem] font-bold tracking-[0.1em] text-[var(--brand)] uppercase'>
            Institucional
          </h2>
          <ul className='space-y-2'>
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
          <h2 className='type-brand mb-4 text-[0.95rem] font-bold tracking-[0.1em] text-[var(--brand)] uppercase'>
            Antes de comprar
          </h2>
          <ul className='space-y-2'>
            {pages.map((page) => (
              <li key={`buy-${page.path}`}>
                <Link href={`/${page.path}`}>{page.h1 || page.path}</Link>
              </li>
            ))}
          </ul>
          <div className='mt-6'>
            <p className='mb-2 type-brand text-[0.8rem] font-semibold tracking-[0.08em] text-[var(--muted)] uppercase'>
              Selos de segurança
            </p>
            <div className='flex flex-wrap items-center gap-3'>
              {brand.siteSeguro ? (
                <Image
                  src={brand.siteSeguro}
                  alt='Site seguro'
                  width={90}
                  height={40}
                  className='h-10 w-auto'
                />
              ) : null}
              {brand.seguro ? (
                <Image
                  src={brand.seguro}
                  alt='Seguro'
                  width={70}
                  height={40}
                  className='h-10 w-auto'
                />
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
