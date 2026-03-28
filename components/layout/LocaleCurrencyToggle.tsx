"use client"

import { useRouter } from "next/navigation"
import { useTransition } from "react"
import type { Locale } from "@/lib/i18n"
import styles from "./LocaleCurrencyToggle.module.css"

function FlagChile({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 16" width={18} height={12} aria-hidden>
      <rect width="24" height="16" fill="#fff" />
      <rect y="5.33" width="24" height="10.67" fill="#d52b1e" />
      <rect width="8" height="5.33" fill="#0039a6" />
      <path
        fill="#fff"
        d="M4 2.2l.35 1.08h1.14L4.57 3.7l.35 1.08L4 4.36 3.08 4.78l.35-1.08L2.51 3.28h1.14L4 2.2z"
      />
    </svg>
  )
}

function FlagUS({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 16" width={18} height={12} aria-hidden>
      <rect width="24" height="16" fill="#b22234" />
      <path
        fill="#fff"
        d="M0 1.23h24v1.23H0zm0 2.46h24v1.23H0zm0 2.46h24v1.23H0zm0 2.46h24v1.23H0zm0 2.46h24v1.23H0zm0 2.46h24V14H0z"
      />
      <rect width="9.6" height="8.62" fill="#3c3b6e" />
    </svg>
  )
}

interface LocaleCurrencyToggleProps {
  locale: Locale
  labels: {
    group: string
    chile: string
    us: string
  }
}

export default function LocaleCurrencyToggle({ locale, labels }: LocaleCurrencyToggleProps) {
  const router = useRouter()
  const [pending, startTransition] = useTransition()

  async function select(next: Locale) {
    if (next === locale || pending) return
    const res = await fetch("/api/locale", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ locale: next }),
    })
    if (!res.ok) return
    startTransition(() => router.refresh())
  }

  return (
    <div className={styles.wrap} role="group" aria-label={labels.group}>
      <button
        type="button"
        className={`${styles.segment} ${locale === "es" ? styles.segmentActive : ""}`}
        onClick={() => select("es")}
        disabled={pending}
        aria-pressed={locale === "es"}
        aria-label={labels.chile}
      >
        <FlagChile className={styles.flag} />
        <span className={styles.code}>CLP</span>
      </button>
      <button
        type="button"
        className={`${styles.segment} ${locale === "en" ? styles.segmentActive : ""}`}
        onClick={() => select("en")}
        disabled={pending}
        aria-pressed={locale === "en"}
        aria-label={labels.us}
      >
        <FlagUS className={styles.flag} />
        <span className={styles.code}>USD</span>
      </button>
    </div>
  )
}
