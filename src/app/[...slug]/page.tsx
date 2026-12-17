import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Breadcrumb } from '@/components/breadcrumb'
import { ListingToolbar } from '@/components/listing-toolbar'
import { PageShell } from '@/components/page-shell'
import { ProductGrid } from '@/components/product-grid'
import {
  allPublicPaths,
  findCategory,
  findPage,
  findProduct,
  getMenu,
  getProductsByPaths,
  sortProducts,
  whatsappProductUrl,
} from '@/lib/catalog'
import { mediaSrc } from '@/lib/media'

type PageProps = {
  params: Promise<{ slug: string[] }>
  searchParams: Promise<{ ord?: string }>
}

export async function generateStaticParams () {
  // Em dev, evita pré-gerar ~900 rotas a cada request.
  if (process.env.NODE_ENV === 'development') return []
  return allPublicPaths().map((path) => ({
    slug: path.split('/').filter(Boolean),
  }))
}

export async function generateMetadata ({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const path = slug.map(decodeURIComponent).join('/')
  const product = findProduct(path)
  if (product) {
    return {
      title: { absolute: product.title || product.h1 },
      description: product.description || undefined,
      alternates: { canonical: `/${product.path}` },
      openGraph: {
        title: product.h1,
        description: product.description,
        images: product.image ? [product.image] : undefined,
      },
    }
  }
  const category = findCategory(path)
  if (category) {
    return {
      title: { absolute: category.title || category.h1 },
      description: category.description || undefined,
      alternates: { canonical: `/${category.path}` },
    }
  }
  const page = findPage(path)
  if (page) {
    return {
      title: { absolute: page.title || page.h1 },
      description: page.description || undefined,
      alternates: { canonical: `/${page.path}` },
    }
  }
  return { title: 'Página não encontrada' }
}

export default async function CatchAllPage ({ params, searchParams }: PageProps) {
  const { slug } = await params
  const query = await searchParams
  const path = slug.map(decodeURIComponent).join('/')

  const product = findProduct(path)
  if (product) {
    const related = getProductsByPaths(product.related || []).filter(
      (item) => item.path !== product.path,
    )
    return (
      <PageShell>
        <Breadcrumb items={product.breadcrumb} />
        <div className='main-panel grid gap-8 md:grid-cols-2'>
          <div className='flex items-center justify-center'>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={mediaSrc(product.image)}
              alt={product.h1}
              width={420}
              height={420}
              className='max-h-[350px] w-auto object-contain'
            />
          </div>
          <div>
            <h1 className='text-2xl font-bold'>{product.h1}</h1>
            <p className='mt-3 text-lg font-semibold text-[#333]'>
              {product.priceLabel || 'Sob Consulta'}
            </p>
            {product.availability ? (
              <p className='mt-2 text-sm text-[#555]'>
                Disponibilidade: {product.availability}
              </p>
            ) : null}
            <a
              href={whatsappProductUrl(product.h1)}
              target='_blank'
              rel='noreferrer'
              className='mt-5 inline-block rounded bg-[#25D366] px-5 py-3 text-sm font-semibold uppercase text-white hover:brightness-95'
            >
              Consultar no WhatsApp
            </a>
            <div className='mt-6 space-y-4 text-sm leading-relaxed text-[#444]'>
              {product.body ? (
                <div>
                  <h2 className='mb-2 text-base font-semibold'>
                    Mais informações sobre este produto
                  </h2>
                  <p className='whitespace-pre-line'>{product.body}</p>
                </div>
              ) : null}
              {product.guarantee ? (
                <div>
                  <h2 className='mb-2 text-base font-semibold'>Garantia</h2>
                  <p>{product.guarantee}</p>
                </div>
              ) : null}
            </div>
          </div>
        </div>
        {related.length > 0 ? (
          <section className='mt-8'>
            <h2 className='mb-4 text-xl font-bold'>Produtos Relacionados</h2>
            <ProductGrid products={related} />
          </section>
        ) : null}
      </PageShell>
    )
  }

  const category = findCategory(path)
  if (category) {
    const products = sortProducts(
      getProductsByPaths(category.products || []),
      query.ord,
    )
    const menuItem = getMenu().find((item) => item.path === category.path)
    const children =
      menuItem?.children ||
      (category.kind === 'category'
        ? getMenu().find((item) => item.id === category.id)?.children
        : undefined)

    return (
      <PageShell>
        <Breadcrumb items={category.breadcrumb} />
        <h1 className='mb-4 text-2xl font-bold'>{category.h1}</h1>
        <ListingToolbar
          path={category.path}
          count={products.length || category.listedCount || 0}
          order={query.ord}
          subcategories={children}
        />
        <ProductGrid products={products} />
      </PageShell>
    )
  }

  const page = findPage(path)
  if (page) {
    return (
      <PageShell>
        <div className='main-panel'>
          <Breadcrumb items={page.breadcrumb} />
          <h1 className='mb-4 text-2xl font-bold'>{page.h1}</h1>
          {page.gallery && page.gallery.length > 0 ? (
            <div className='mb-6 grid grid-cols-2 gap-3 md:grid-cols-3'>
              {page.gallery.map((src) => (
                <Image
                  key={src}
                  src={src}
                  alt={page.h1}
                  width={400}
                  height={300}
                  className='h-auto w-full rounded object-cover'
                />
              ))}
            </div>
          ) : null}
          {page.body ? (
            <div className='prose-site whitespace-pre-line text-[#444]'>
              {page.path.includes('Como-Comprar')
                ? page.body.replace(
                  /carrinho|login|cadastro/gi,
                  'consulta pelo WhatsApp',
                )
                : page.body}
            </div>
          ) : (
            <p className='text-[#666]'>Conteúdo institucional.</p>
          )}
          {page.path.includes('Como-Comprar') ? (
            <p className='mt-4 rounded bg-[#f7f7f7] p-3 text-sm'>
              Os preços são sob consulta. Para solicitar um orçamento, fale conosco
              pelo WhatsApp ou pela página de{' '}
              <Link href='/contato' className='underline'>
                contato
              </Link>
              .
            </p>
          ) : null}
        </div>
      </PageShell>
    )
  }

  notFound()
}
