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
    <footer className='mt-auto bg-[var(--footer)] text-[13px] text-[#292929]'>
      <div className='border-b border-[#d8d8d8]'>
        <div className='shop-width grid items-center gap-4 px-4 py-6 md:grid-cols-2'>
          <div className='text-center md:text-left'>
            <p className='text-base font-semibold'>
              Cadastre-se para receber nossas novidades
            </p>
            <p className='mt-1 text-[#555]'>
              Cadastre-se para receber ofertas e novidades exclusivas!
            </p>
          </div>
          <div className='flex gap-2'>
            <input
              type='email'
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder='Digite seu e-mail'
              className='min-w-0 flex-1 rounded border border-[#cfcfcf] bg-white px-3 py-2'
            />
            <button
              type='button'
              onClick={openNewsletter}
              className='rounded bg-[var(--green)] px-4 py-2 font-semibold text-white hover:brightness-95'
            >
              Cadastrar
            </button>
          </div>
        </div>
      </div>

      <div className='shop-width grid gap-8 px-4 py-8 md:grid-cols-3'>
        <div>
          {brand.logo ? (
            <Image
              src={brand.logo}
              alt={site.name}
              width={160}
              height={70}
              className='mb-3 h-14 w-auto object-contain'
            />
          ) : null}
          <p className='font-semibold'>
            {site.name} - CNPJ {site.cnpj}
          </p>
          <p className='mt-1'>{site.address}</p>
          <p className='mt-1'>Telefone: {site.phone}</p>
          <p className='mt-1'>
            E-mail:{' '}
            <a className='underline' href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </p>
          <p className='mt-1'>Horário: {site.hours}</p>
          <div className='mt-4 flex flex-wrap items-center gap-3'>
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
            <div className='mt-4'>
              <p className='mb-2 font-semibold'>Meios de pagamento</p>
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
          <h2 className='mb-3 text-sm font-bold uppercase'>Institucional</h2>
          <ul className='space-y-1.5'>
            <li>
              <Link href='/' className='hover:underline'>
                Página Inicial
              </Link>
            </li>
            <li>
              <Link href='/contato' className='hover:underline'>
                Fale Conosco
              </Link>
            </li>
            {pages.slice(0, 6).map((page) => (
              <li key={page.path}>
                <Link href={`/${page.path}`} className='hover:underline'>
                  {page.h1 || page.path}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className='mb-3 text-sm font-bold uppercase'>Antes de comprar</h2>
          <ul className='space-y-1.5'>
            {pages.map((page) => (
              <li key={`buy-${page.path}`}>
                <Link href={`/${page.path}`} className='hover:underline'>
                  {page.h1 || page.path}
                </Link>
              </li>
            ))}
          </ul>
          <div className='mt-5'>
            <p className='mb-2 font-semibold'>Selos de segurança</p>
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
