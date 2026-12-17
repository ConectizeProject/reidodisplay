import { getSite } from '@/lib/catalog'
import { WhatsappIcon } from '@/components/whatsapp-icon'

export function FloatingContacts () {
  const site = getSite()
  const whatsapp = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent('Olá, vim pelo site da Rei do Display')}`

  return (
    <a
      href={whatsapp}
      target='_blank'
      rel='noreferrer'
      className='floating-whatsapp'
      aria-label='WhatsApp'
      title='WhatsApp'
    >
      <WhatsappIcon size={26} className='wa-icon' />
    </a>
  )
}
