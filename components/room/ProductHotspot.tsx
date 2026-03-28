"use client"

import { useState, useRef, useLayoutEffect, useEffect, useCallback } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { addItemToCart } from "../../app/actions/cart"
import { formatPrice, priceForQty } from "../../lib/pricing"
import type { Dictionary } from "../../lib/i18n"
import type { ProductHotspot as ProductHotspotType } from "../../lib/rooms"
import styles from "./ProductHotspot.module.css"

const LEAVE_DELAY_MS = 400

interface ProductHotspotProps {
  hotspot: ProductHotspotType
  dictionary: Dictionary
  locale: "es" | "en"
}

export default function ProductHotspot({ hotspot, dictionary, locale }: ProductHotspotProps) {
  const router = useRouter()
  const [isHovered, setIsHovered] = useState(false)
  const [isAddingToCart, setIsAddingToCart] = useState(false)
  const [cardLayout, setCardLayout] = useState<{ top: number; left: number; width: number } | null>(null)
  const leaveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const anchorRef = useRef<HTMLDivElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)
  const addToCartInFlightRef = useRef(false)

  const { product, x, y } = hotspot

  const cancelLeaveTimer = useCallback(() => {
    if (leaveTimerRef.current !== null) {
      clearTimeout(leaveTimerRef.current)
      leaveTimerRef.current = null
    }
  }, [])

  const scheduleClose = useCallback(() => {
    cancelLeaveTimer()
    leaveTimerRef.current = setTimeout(() => {
      const dot = anchorRef.current
      const card = cardRef.current
      const stillOver =
        (typeof dot?.matches === "function" && dot.matches(":hover")) ||
        (typeof card?.matches === "function" && card.matches(":hover"))
      if (!stillOver) {
        setIsHovered(false)
      }
      leaveTimerRef.current = null
    }, LEAVE_DELAY_MS)
  }, [cancelLeaveTimer])

  const openHotspot = useCallback(() => {
    cancelLeaveTimer()
    setIsHovered(true)
  }, [cancelLeaveTimer])

  useEffect(() => () => cancelLeaveTimer(), [cancelLeaveTimer])

  const updateCardLayout = useCallback(() => {
    const el = anchorRef.current
    if (!el) {
      setCardLayout(null)
      return
    }
    const rect = el.getBoundingClientRect()
    const margin = 16
    const vw = window.innerWidth
    const vh = window.innerHeight
    const cardWidth = Math.min(288, vw - margin * 2)
    const estHeight = 420
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2

    let left = cx + 14
    if (left + cardWidth > vw - margin) {
      left = cx - cardWidth - 14
    }
    left = Math.max(margin, Math.min(left, vw - cardWidth - margin))

    let top = cy - 80
    top = Math.max(margin, Math.min(top, vh - estHeight - margin))

    setCardLayout({ top, left, width: cardWidth })
  }, [])

  useLayoutEffect(() => {
    if (!isHovered) {
      setCardLayout(null)
      return
    }
    updateCardLayout()
    window.addEventListener("resize", updateCardLayout)
    return () => window.removeEventListener("resize", updateCardLayout)
  }, [isHovered, updateCardLayout])

  const t = (key: string): string => {
    const keys = key.split(".")
    let value: unknown = dictionary

    for (const k of keys) {
      value = (value as Record<string, unknown>)?.[k]
    }

    return typeof value === "string" ? value : key
  }

  const productTitle = locale === "en" && product.title.en ? product.title.en : product.title.es
  const basePrice = product.priceTiers[0]?.unitPrice || 0

  const handleAddToCart = useCallback(async () => {
    if (product.stock <= 0 || !product.priceTiers.length || addToCartInFlightRef.current) return
    addToCartInFlightRef.current = true
    setIsAddingToCart(true)
    try {
      const pricing = priceForQty(product.priceTiers, 1)
      const productImage = product.gallery[0]?.src || "/placeholder.svg"
      const result = await addItemToCart({
        productId: product.id,
        slug: product.slug,
        title: productTitle,
        image: productImage,
        quantity: 1,
        unitPrice: pricing.unit,
      })
      if (result.success) {
        router.refresh()
      }
    } finally {
      addToCartInFlightRef.current = false
      setIsAddingToCart(false)
    }
  }, [product, productTitle, router])

  return (
    <div className={styles.hotspot} style={{ left: `${x}%`, top: `${y}%` }}>
      <div
        ref={anchorRef}
        className={styles.hotspotDotWrap}
        onPointerEnter={openHotspot}
        onPointerLeave={scheduleClose}
      >
        <div className={`${styles.indicator} ${isHovered ? styles.active : ""}`}>
          <div className={styles.pulse} />
          <div className={styles.dot} />
        </div>
      </div>

      {isHovered && cardLayout && (
        <div
          ref={cardRef}
          className={styles.productCardFixed}
          style={{
            top: cardLayout.top,
            left: cardLayout.left,
            width: cardLayout.width,
          }}
          onPointerEnter={openHotspot}
          onPointerLeave={scheduleClose}
        >
          <div className={styles.cardContent}>
            <Link
              href={`/p/${product.slug}`}
              className={styles.productImageLink}
              aria-label={t("product.viewPiece")}
              onClick={(e) => e.stopPropagation()}
            >
              <div className={styles.productImage}>
                <img
                  src={product.gallery[0]?.src || "/placeholder.svg"}
                  alt={product.gallery[0]?.alt || productTitle}
                  loading="lazy"
                />
              </div>
            </Link>

            <div className={styles.productInfo}>
              <h3 className={styles.productTitle}>{productTitle}</h3>

              <div className={styles.productMeta}>
                <span className={styles.price}>{formatPrice(basePrice, locale)}</span>

                {product.stock > 0 ? (
                  <span className={styles.stock}>
                    {product.stock} {t("product.units")}
                  </span>
                ) : (
                  <span className={styles.outOfStock}>Sin stock</span>
                )}
              </div>

              <div className={styles.productMaterials}>
                {product.materials.slice(0, 2).map((material, index) => (
                  <span key={index} className={styles.material}>
                    {material}
                  </span>
                ))}
              </div>

              <button
                type="button"
                className={styles.addToCartButton}
                disabled={product.stock <= 0 || !product.priceTiers.length || isAddingToCart}
                onClick={(e) => {
                  e.stopPropagation()
                  void handleAddToCart()
                }}
              >
                {isAddingToCart ? t("common.loading") : t("product.addToCart")}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
