export type BreadcrumbItem = {
  name: string
  path: string
}

export type MenuChild = {
  path: string
  name: string
  id?: string
}

export type MenuItem = {
  path: string
  name: string
  id?: string
  children: MenuChild[]
}

export type CatalogProduct = {
  path: string
  kind: 'product'
  status: number
  title: string
  h1: string
  description: string
  breadcrumb: BreadcrumbItem[]
  id?: string
  slugName?: string
  subcategoryId?: string
  categoryId?: string
  categorySlug?: string
  subcategorySlug?: string
  guarantee?: string
  body?: string
  availability?: string
  related?: string[]
  priceLabel?: string
  image?: string | null
  imageSource?: string
  categoryPath?: string
  categoryName?: string
  subcategoryPath?: string
  subcategoryName?: string
}

export type CatalogCategory = {
  path: string
  kind: 'category' | 'subcategory'
  status: number
  title: string
  h1: string
  description: string
  breadcrumb: BreadcrumbItem[]
  id?: string
  nameSlug?: string
  parentNameSlug?: string
  parentId?: string
  products?: string[]
  listedCount?: number
}

export type CatalogPage = {
  path: string
  kind: 'page' | 'contact' | 'home'
  status: number
  title: string
  h1: string
  description: string
  breadcrumb: BreadcrumbItem[]
  body?: string
  gallery?: string[]
  banners?: string[]
  menuLinks?: Array<{ path: string; name: string }>
}

export type Catalog = {
  source: string
  scrapedAt: string
  brand: Record<string, string | null>
  site: {
    name: string
    tagline: string
    description: string
    email: string
    phone: string
    whatsapp: string
    whatsappBanner: string
    address: string
    cnpj: string
    hours: string
    gtm: string
    ga: string
    facebookPixel: string
  }
  home: CatalogPage | null
  menu: MenuItem[]
  categories: CatalogCategory[]
  subcategories: CatalogCategory[]
  products: CatalogProduct[]
  pages: CatalogPage[]
  contact: CatalogPage | null
  aliases: Record<string, string>
  errors: Array<{ path?: string; status?: number; error?: string }>
  stats: Record<string, number>
}
