"use client"

import { useEffect, useMemo, useState } from "react"
import styles from "./LayoutDebugGrid.module.css"

const COLUMN_COUNT = 12

function columnLetter(index: number): string {
  return String.fromCharCode(65 + index)
}

function computeRowCount(innerHeight: number): number {
  const bandPx = innerHeight * 0.1
  if (bandPx <= 0) return 10
  return Math.max(1, Math.ceil(innerHeight / bandPx))
}

/**
 * Full-viewport alignment grid (12 cols × 10vh rows) with cell tags A1 … Ln.
 * Enable: NEXT_PUBLIC_DEBUG_LAYOUT_GRID=true in .env.local, then restart dev server.
 */
export function LayoutDebugGrid() {
  const [rowCount, setRowCount] = useState(10)

  useEffect(() => {
    const update = () => setRowCount(computeRowCount(window.innerHeight))
    update()
    window.addEventListener("resize", update)
    return () => window.removeEventListener("resize", update)
  }, [])

  const labels = useMemo(() => {
    const out: { id: string; tag: string; col: number; row: number }[] = []
    for (let c = 0; c < COLUMN_COUNT; c++) {
      for (let r = 0; r < rowCount; r++) {
        const tag = `${columnLetter(c)}${r + 1}`
        out.push({ id: tag, tag, col: c, row: r })
      }
    }
    return out
  }, [rowCount])

  if (process.env.NEXT_PUBLIC_DEBUG_LAYOUT_GRID !== "true") {
    return null
  }

  return (
    <div className={styles.overlay} aria-hidden data-layout-debug-grid>
      <div className={styles.columns} />
      <div className={styles.rows} />
      <div className={styles.edge} />
      <div className={styles.centerV} />
      <div className={styles.centerH} />
      <div className={styles.thirdUpper} />
      <div className={styles.thirdLower} />

      <div className={styles.labels}>
        {labels.map(({ id, tag, col, row }) => (
          <span
            key={id}
            className={styles.cellLabel}
            style={{
              left: `calc((${col} + 0.5) * 100% / ${COLUMN_COUNT})`,
              top: `calc((${row} + 0.5) * 10vh)`,
            }}
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  )
}
