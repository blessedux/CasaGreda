import { getEverShopStoreBaseUrl } from "./config"

/** EverShop storefront product page path; urlKey matches EverShop `url_key`. */
export function everShopProductUrl(urlKey: string): string | null {
  const base = getEverShopStoreBaseUrl()
  if (!base) return null
  const key = encodeURIComponent(urlKey.trim())
  return `${base}/product/${key}`
}

/** Cart/checkout on the EverShop host (native checkout). */
export function everShopCartUrl(): string | null {
  const base = getEverShopStoreBaseUrl()
  if (!base) return null
  return `${base}/cart`
}

export function everShopStoreHomeUrl(): string | null {
  return getEverShopStoreBaseUrl()
}
