import type { Metadata } from 'next'
import { PageShell } from '@/components/page-shell'
import { ProductGrid } from '@/components/product-grid'
import { SearchForm } from '@/components/search-form'
import { searchProducts } from '@/lib/catalog'

type PageProps = {
  searchParams: Promise<{ chaves?: string }>
}

export const metadata: Metadata = {
  title: 'Busca',
  robots: {
    index: false,
    follow: true,
  },
}

export default async function SearchPage ({ searchParams }: PageProps) {
  const query = await searchParams
  const term = (query.chaves || '').trim()
  const products = term ? searchProducts(term) : []

  return (
    <PageShell>
      <div className='space-y-4'>
        <div className='main-panel space-y-3'>
          <h1 className='text-2xl font-bold'>Busca</h1>
          <SearchForm defaultValue={term} />
          {term ? (
            <p className='text-sm text-[#555]'>
              {`Resultados para "${term}": ${products.length}`}
            </p>
          ) : (
            <p className='text-sm text-[#555]'>
              Digite um termo para pesquisar no catálogo.
            </p>
          )}
        </div>
        <ProductGrid products={products} />
      </div>
    </PageShell>
  )
}
