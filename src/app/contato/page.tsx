import type { Metadata } from 'next'
import { PageShell } from '@/components/page-shell'
import { formatPhone, telHref } from '@/lib/contact'
import { getSite, whatsappGeneralUrl } from '@/lib/catalog'

export const metadata: Metadata = {
  title: 'Fale Conosco',
  description: 'Entre em contato com a Rei do Display',
  alternates: { canonical: '/contato' },
}

export default function ContactPage () {
  const site = getSite()
  const phoneLabel = formatPhone(site.phone)

  return (
    <PageShell>
      <div className='grid gap-4 md:grid-cols-2'>
        <section className='main-panel'>
          <h1 className='mb-4 text-2xl font-bold'>Fale Conosco</h1>
          <ul className='space-y-2 text-[#444]'>
            <li>
              <strong>Endereço:</strong> {site.address}
            </li>
            <li>
              <strong>Telefone:</strong>{' '}
              <a href={telHref(site.phone)} className='underline'>
                {phoneLabel}
              </a>
            </li>
            <li>
              <strong>E-mail:</strong>{' '}
              <a href={`mailto:${site.email}`} className='underline'>
                {site.email}
              </a>
            </li>
            <li>
              <strong>Horário:</strong> {site.hours}
            </li>
            <li>
              <strong>WhatsApp:</strong>{' '}
              <a
                href={whatsappGeneralUrl()}
                target='_blank'
                rel='noreferrer'
                className='underline'
              >
                {phoneLabel}
              </a>
            </li>
          </ul>
        </section>

        <section className='main-panel'>
          <h2 className='mb-4 text-lg font-semibold'>Envie uma mensagem</h2>
          <form
            action={`mailto:${site.email}`}
            method='post'
            encType='text/plain'
            className='space-y-3'
          >
            <div>
              <label htmlFor='nome' className='mb-1 block text-sm'>
                Nome
              </label>
              <input
                id='nome'
                name='nome'
                required
                className='w-full border border-[#c5c5c5] px-3 py-2'
              />
            </div>
            <div>
              <label htmlFor='email' className='mb-1 block text-sm'>
                E-mail
              </label>
              <input
                id='email'
                name='email'
                type='email'
                required
                className='w-full border border-[#c5c5c5] px-3 py-2'
              />
            </div>
            <div>
              <label htmlFor='telefone' className='mb-1 block text-sm'>
                Telefone
              </label>
              <input
                id='telefone'
                name='telefone'
                className='w-full border border-[#c5c5c5] px-3 py-2'
              />
            </div>
            <div>
              <label htmlFor='mensagem' className='mb-1 block text-sm'>
                Mensagem
              </label>
              <textarea
                id='mensagem'
                name='mensagem'
                required
                rows={5}
                className='w-full border border-[#c5c5c5] px-3 py-2'
              />
            </div>
            <div className='flex flex-wrap gap-3'>
              <button
                type='submit'
                className='bg-[var(--nav)] px-4 py-2 text-sm font-semibold text-white hover:brightness-110'
              >
                Enviar por e-mail
              </button>
              <a
                href={whatsappGeneralUrl('Olá! Vim pelo site e gostaria de atendimento.')}
                target='_blank'
                rel='noreferrer'
                className='bg-[var(--whatsapp)] px-4 py-2 text-sm font-semibold text-white hover:brightness-95'
              >
                Falar no WhatsApp
              </a>
            </div>
          </form>
        </section>
      </div>
    </PageShell>
  )
}
