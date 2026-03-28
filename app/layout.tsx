import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import { getLocaleFromHeaders } from "../lib/i18n"
import { headers } from "next/headers"
import "../design-system/globals.css"
import { LayoutDebugGrid } from "../components/dev/LayoutDebugGrid"

export const metadata: Metadata = {
  title: "Casa Greda - Tradición en tu mesa",
  description: "Casa Greda - Cerámica Ancestral Chilena. Sitio en mantención, vuelva pronto.",
  generator: "Casa Greda",
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const headersList = headers()
  const locale = getLocaleFromHeaders(headersList)

  return (
    <html lang={locale === "en" ? "en" : "es"} className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="font-sans">
        <LayoutDebugGrid />
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
