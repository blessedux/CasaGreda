/**
 * v1 catalog mirrored in Next for Casa Greda styling. Each `urlKey` must match
 * the product `url_key` in EverShop admin so "Comprar" deep-links to checkout there.
 */

export interface TiendaProduct {
  slug: string
  urlKey: string
  name: string
  shortDescription: string
  /** Display-only hint; EverShop is source of truth for price/stock */
  priceHint?: string
  imageSrc: string
}

export const TIENDA_PRODUCTS: TiendaProduct[] = [
  {
    slug: "plato-greda-mediano",
    urlKey: "plato-greda-mediano",
    name: "Plato de greda mediano",
    shortDescription: "Pieza tradicional para uso diario; acabado artesanal.",
    priceHint: "Ver precio en tienda",
    imageSrc: "/placeholder.svg",
  },
]

export function getTiendaProductBySlug(slug: string): TiendaProduct | undefined {
  return TIENDA_PRODUCTS.find((p) => p.slug === slug)
}

export function listTiendaProducts(): TiendaProduct[] {
  return [...TIENDA_PRODUCTS]
}
