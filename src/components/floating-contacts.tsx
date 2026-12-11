import { getSite } from '@/lib/catalog'

export function FloatingContacts () {
  const site = getSite()
  const whatsapp = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent('Olá, vim pelo site da Rei do Display')}`

  return (
    <a
      href={whatsapp}
      target='_blank'
      rel='noreferrer'
      className='fixed bottom-5 left-4 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--whatsapp)] text-sm font-bold text-white shadow-md hover:brightness-95'
      aria-label='WhatsApp'
      title='WhatsApp'
    >
      WA
    </a>
  )
}
