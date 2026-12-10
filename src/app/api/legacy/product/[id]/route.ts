import { NextResponse } from 'next/server'
import { getProductById } from '@/lib/catalog'

type RouteContext = {
  params: Promise<{ id: string }>
}

export async function GET (request: Request, context: RouteContext) {
  const { id } = await context.params
  const product = getProductById(id)
  const origin = new URL(request.url).origin
  if (!product) {
    return NextResponse.redirect(new URL('/', origin), 302)
  }
  return NextResponse.redirect(new URL(`/${product.path}`, origin), 308)
}
