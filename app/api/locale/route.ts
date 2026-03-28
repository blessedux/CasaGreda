import { NextResponse } from "next/server"
import type { Locale } from "@/lib/i18n"

export async function POST(request: Request) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 })
  }

  const locale = (body as { locale?: string })?.locale
  if (locale !== "es" && locale !== "en") {
    return NextResponse.json({ error: "Invalid locale" }, { status: 400 })
  }

  const res = NextResponse.json({ ok: true, locale: locale as Locale })
  res.cookies.set("locale", locale, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
  })
  return res
}
