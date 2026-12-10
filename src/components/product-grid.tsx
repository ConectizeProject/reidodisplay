import { ProductCard } from '@/components/product-card'
import type { CatalogProduct } from '@/lib/types'

export function ProductGrid ({ products }: { products: CatalogProduct[] }) {
  if (!products.length) {
    return (
      <p className='main-panel text-center text-[#555]'>
        Nenhum produto encontrado.
      </p>
    )
  }

  return (
    <div className='product-grid'>
      {products.map((product) => (
        <ProductCard key={product.path} product={product} />
      ))}
    </div>
  )
}
