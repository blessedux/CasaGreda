import type React from "react"
import { headers } from "next/headers"
import { getDictionary, getLocaleFromHeaders } from "@/lib/i18n"
import { getCartFromCookies } from "@/lib/cart"
import SiteHeader from "@/components/layout/SiteHeader"
import styles from "./tienda.module.css"

export default async function TiendaLayout({ children }: { children: React.ReactNode }) {
  const headersList = headers()
  const locale = getLocaleFromHeaders(headersList)
  const dict = await getDictionary(locale)
  const cart = getCartFromCookies()

  return (
    <div className={styles.page}>
      <SiteHeader cart={cart} dictionary={dict} locale={locale} />
      {children}
    </div>
  )
}
