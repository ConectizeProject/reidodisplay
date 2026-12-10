import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function proxy (request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl

  if (pathname.toLowerCase() === '/produtos.asp') {
    const productId = searchParams.get('produto')
    if (productId) {
      const url = request.nextUrl.clone()
      url.pathname = `/api/legacy/product/${encodeURIComponent(productId)}`
      url.search = ''
      return NextResponse.rewrite(url)
    }
  }

  if (pathname.toLowerCase() === '/consultafamilia.asp') {
    const familiaId = searchParams.get('FamiliaID') || searchParams.get('familiaid')
    const an = searchParams.get('an')
    if (familiaId && an) {
      const url = request.nextUrl.clone()
      url.pathname = `/${familiaId}_${an}`
      url.search = ''
      return NextResponse.redirect(url, 308)
    }
  }

  if (pathname.toLowerCase() === '/busca.asp') {
    const url = request.nextUrl.clone()
    url.pathname = '/busca'
    return NextResponse.redirect(url, 308)
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    '/produtos.asp',
    '/Produtos.asp',
    '/consultafamilia.asp',
    '/ConsultaFamilia.asp',
    '/busca.asp',
    '/Busca.asp',
  ],
}
