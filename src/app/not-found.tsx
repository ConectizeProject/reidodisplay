import type { Metadata } from 'next'
import Link from 'next/link'
import { PageShell } from '@/components/page-shell'
import { getSite } from '@/lib/catalog'

export const metadata: Metadata = {
  title: {
    absolute: 'Página não encontrada | Rei do Display',
  },
  robots: {
    index: false,
    follow: false,
  },
}

export default function NotFound () {
  const site = getSite()

  return (
    <PageShell>
      <section className='not-found' aria-labelledby='not-found-title'>
        <div className='not-found__grid'>
          <p className='not-found__code m-0' aria-hidden>
            404
          </p>
          <div className='not-found__inner flex flex-col items-start gap-5 text-left'>
            <p className='type-brand m-0 text-[0.85rem] font-semibold tracking-[0.14em] text-[var(--muted)] uppercase'>
              {site.name}
            </p>
            <div className='not-found__copy'>
              <h1
                id='not-found-title'
                className='type-brand m-0 text-[clamp(1.75rem,4vw,2.5rem)] font-bold tracking-[0.02em] text-[var(--foreground)]'
              >
                Esta página não existe
              </h1>
              <p className='mt-3 text-[1.05rem] leading-relaxed text-[var(--foreground)]'>
                Você está tentando acessar uma página que não existe. A página pode
                ter sido removida ou renomeada.
              </p>
              <p className='mt-3 text-[var(--muted)]'>
                Se você acredita que isso é um erro, gentilmente pedimos que acione o
                suporte.
              </p>
              <p className='mt-4 text-[var(--muted)]'>
                Atenciosamente,
                <br />
                Webmaster
              </p>
            </div>
            <div className='not-found__actions flex flex-wrap items-center gap-x-5 gap-y-3 pl-12 sm:pl-0'>
              <Link href='/' className='not-found__cta'>
                Voltar para a página inicial
              </Link>
              <Link href='/contato' className='not-found__secondary'>
                Falar com o suporte
              </Link>
              <Link href='/busca' className='not-found__secondary'>
                Buscar no catálogo
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  )
}
