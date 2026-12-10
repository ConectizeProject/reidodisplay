import Link from 'next/link'
import { mediaSrc } from '@/lib/media'
import type { CatalogProduct } from '@/lib/types'

export function ProductCard ({ product }: { product: CatalogProduct }) {
  const href = `/${product.path}`
  const image = mediaSrc(product.image)

  return (
    <article className='product-card'>
      <Link href={href} title={product.h1}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image}
          alt={product.h1 || product.title}
          width={220}
          height={220}
          loading='lazy'
        />
        <h2>{product.h1}</h2>
      </Link>
      <p className='price'>{product.priceLabel || 'Sob Consulta'}</p>
      <div className='cta'>
        <Link href={href}>Consultar</Link>
      </div>
    </article>
  )
}
