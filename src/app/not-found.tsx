import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

export const metadata: Metadata = {
  title: {
    absolute: 'ERRO 404',
  },
  robots: {
    index: false,
    follow: false,
  },
}

export default function NotFound () {
  return (
    <div className='fixed inset-0 z-[100] flex flex-col items-center justify-start overflow-auto bg-[#ebebeb] px-4 pt-10 text-center'>
      <Image
        src='/imagens_do_site/erro-404.png'
        alt='Erro 404'
        width={600}
        height={320}
        className='mb-6 w-full max-w-[90%] object-contain'
        priority
      />
      <div
        className='mx-auto w-full max-w-xl text-[14px] leading-5 text-[#333]'
        style={{ fontFamily: 'Verdana, sans-serif' }}
      >
        <p className='font-bold'>
          Você está tentando acessar uma página que não existe.
          <br />
          A página pode ter sido removida ou renomeada.
        </p>
        <p className='mt-4'>
          Se você acredita que isso é um erro, gentilmente pedimos que acione o
          suporte.
        </p>
        <p className='mt-4'>
          Atenciosamente,
          <br />
          Webmaster
        </p>
        <p className='mt-6'>
          <Link
            href='/'
            className='inline-block rounded bg-[#333] px-4 py-2 text-sm font-semibold text-white hover:bg-[#111]'
          >
            Voltar para a página inicial
          </Link>
        </p>
      </div>
    </div>
  )
}
