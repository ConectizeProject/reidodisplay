import Link from 'next/link'
import type { MenuChild } from '@/lib/types'

export function ListingToolbar ({
  path,
  count,
  order,
  subcategories,
}: {
  path: string
  count: number
  order?: string
  subcategories?: MenuChild[]
}) {
  const current = order || 'prodaz'

  return (
    <div className='main-panel mb-4 space-y-3'>
      <p>
        <strong>{count}</strong> produtos nesta categoria
      </p>

      <div className='flex flex-wrap items-center gap-2 text-sm'>
        <span>Ordenar por:</span>
        <Link
          href={`/${path}?ord=prodaz`}
          className={`border px-2 py-1 ${current === 'prodaz' ? 'border-[var(--nav)] bg-[var(--nav)] text-white' : 'border-[#c5c5c5] bg-white'}`}
        >
          Nome A-Z
        </Link>
        <Link
          href={`/${path}?ord=prodza`}
          className={`border px-2 py-1 ${current === 'prodza' ? 'border-[var(--nav)] bg-[var(--nav)] text-white' : 'border-[#c5c5c5] bg-white'}`}
        >
          Nome Z-A
        </Link>
      </div>

      {subcategories && subcategories.length > 0 ? (
        <div className='flex flex-wrap gap-2 text-sm'>
          <span className='mr-1 self-center'>Subcategorias:</span>
          {subcategories.map((child) => (
            <Link
              key={child.path}
              href={`/${child.path}`}
              className='border border-[#c5c5c5] bg-white px-2 py-1 hover:bg-[#f3f3f3]'
            >
              {child.name}
            </Link>
          ))}
        </div>
      ) : null}
    </div>
  )
}
