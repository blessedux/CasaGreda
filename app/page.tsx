"use client"

import Link from "next/link"
import styles from "./page.module.css"

export const dynamic = "force-dynamic"

export default function HomePage() {
  return (
    <main className={styles.landing}>
      <div className={styles.background} aria-hidden />
      <div className={styles.ctaLayer}>
        <div className={styles.ctaBand}>
          <Link href="/rooms/taller" className={styles.enterStore}>
            Enter store
          </Link>
        </div>
      </div>
    </main>
  )
}
