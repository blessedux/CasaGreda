/**
 * EverShop integration flags. Store URL is public (same value as Vercel NEXT_PUBLIC_*).
 */

export function getEverShopStoreBaseUrl(): string | null {
  const raw = process.env.NEXT_PUBLIC_EVERSHOP_STORE_URL?.trim()
  if (!raw) return null
  return raw.replace(/\/+$/, "")
}

export function isEverShopStoreConfigured(): boolean {
  return getEverShopStoreBaseUrl() !== null
}
