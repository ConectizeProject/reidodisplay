import Link from 'next/link'
import type { BreadcrumbItem } from '@/lib/types'

export function Breadcrumb ({ items }: { items: BreadcrumbItem[] }) {
  if (!items.length) return null

  return (
    <nav aria-label='Breadcrumb' className='mb-4 text-sm text-[#666]'>
      <ol className='flex flex-wrap items-center gap-1'>
        <li>
          <Link href='/' className='hover:underline'>
            Início
          </Link>
        </li>
        {items.map((item, index) => {
          const isLast = index === items.length - 1
          const label = item.name.replace(/^Início\s*/i, '').trim() || item.name
          if (!label || /^in[ií]cio$/i.test(label)) return null
          return (
            <li key={`${item.path}-${index}`} className='flex items-center gap-1'>
              <span aria-hidden>/</span>
              {item.path && !isLast ? (
                <Link href={`/${item.path}`} className='hover:underline'>
                  {label}
                </Link>
              ) : (
                <span className='text-[#333]'>{label}</span>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
