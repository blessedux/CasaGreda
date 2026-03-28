"use client"

import Link from "next/link"
import styles from "./PatioNavButton.module.css"

interface PatioNavButtonProps {
  href: string
  label: string
}

/** Upper-left arrow in a circle; expands to show `label` (e.g. Patio) on hover. */
export default function PatioNavButton({ href, label }: PatioNavButtonProps) {
  return (
    <Link href={href} className={styles.patioLink} aria-label={label}>
      <span className={styles.patioInner}>
        <span className={styles.arrowWrap} aria-hidden>
          <svg className={styles.arrow} viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M19 19L5 5M5 5v8M5 5h8"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <span className={styles.label}>{label}</span>
      </span>
    </Link>
  )
}
