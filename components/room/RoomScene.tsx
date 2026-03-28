"use client"

import { useState, useEffect, useCallback, type CSSProperties, type PointerEvent } from "react"
import Link from "next/link"
import { Button } from "../../design-system"
import CartDrawer from "../layout/CartDrawer"
import type { Cart } from "../../lib/cart"
import type { Dictionary } from "../../lib/i18n"
import type { Room } from "../../lib/rooms"
import ProductHotspot from "./ProductHotspot"
import PatioNavButton from "./PatioNavButton"
import styles from "./RoomScene.module.css"

interface RoomSceneProps {
  room: Room
  dictionary: Dictionary
  locale: "es" | "en"
  cart: Cart
}

export default function RoomScene({ room, dictionary, locale, cart }: RoomSceneProps) {
  const [imageLoaded, setImageLoaded] = useState(false)
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [parallax, setParallax] = useState({ x: 0, y: 0 })
  const [reduceMotion, setReduceMotion] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const apply = () => setReduceMotion(mq.matches)
    apply()
    mq.addEventListener("change", apply)
    return () => mq.removeEventListener("change", apply)
  }, [])

  const t = (key: string): string => {
    const keys = key.split(".")
    let value: any = dictionary

    for (const k of keys) {
      value = value?.[k]
    }

    return typeof value === "string" ? value : key
  }

  const roomTitle = locale === "en" && room.title.en ? room.title.en : room.title.es
  const roomIntro = locale === "en" && room.intro?.en ? room.intro.en : room.intro?.es
  const useFullBleedLayout =
    room.id === "taller" || room.id === "cocina" || room.id === "rituales" || room.id === "regalos"
  const shiftFullBleedImageUp =
    room.id === "regalos" || room.id === "cocina" || room.id === "rituales"

  const parallaxStyle: CSSProperties | undefined =
    useFullBleedLayout && !reduceMotion
      ? ({
          ["--parallax-x" as string]: `${parallax.x}px`,
          ["--parallax-y" as string]: `${parallax.y}px`,
        } as CSSProperties)
      : undefined

  const onScenePointerMove = useCallback(
    (e: PointerEvent<HTMLDivElement>) => {
      if (!useFullBleedLayout || reduceMotion) return
      const rect = e.currentTarget.getBoundingClientRect()
      const nx = (e.clientX - rect.left) / rect.width - 0.5
      const ny = (e.clientY - rect.top) / rect.height - 0.5
      const maxPx = 18
      const maxPy = 14
      setParallax({ x: nx * 2 * maxPx, y: ny * 2 * maxPy })
    },
    [useFullBleedLayout, reduceMotion],
  )

  const onScenePointerLeave = useCallback(() => {
    setParallax({ x: 0, y: 0 })
  }, [])

  return (
    <div className={`${styles.roomScene} ${useFullBleedLayout ? styles.roomSceneFullBleed : ""}`}>
      {useFullBleedLayout && (
        <div
          className={styles.fullBleedBackground}
          aria-hidden
          style={parallaxStyle}
        >
          <img
            src={room.media.src}
            alt=""
            className={`${styles.fullBleedImage} ${imageLoaded ? styles.loaded : ""} ${
              shiftFullBleedImageUp ? styles.fullBleedImageShiftUp : ""
            } ${useFullBleedLayout && !reduceMotion ? styles.fullBleedImageParallax : ""}`}
            onLoad={() => setImageLoaded(true)}
          />
          <div className={styles.fullBleedOverlay} />
        </div>
      )}

      {/* Navigation Header */}
      <header className={`${styles.header} ${useFullBleedLayout ? styles.headerTransparent : ""}`}>
        <div className={styles.headerContent}>
          <Link href="/" className={styles.backButton}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path
                d="M12.5 15L7.5 10L12.5 5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>{t("common.back")}</span>
          </Link>

          <h1 className={styles.roomTitle}>{roomTitle}</h1>

          <div className={styles.headerActions}>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setIsCartOpen(true)}
              className={`${styles.cartButton} ${useFullBleedLayout ? styles.headerControlOnPhoto : ""}`}
              aria-label={`${t("nav.cart")} (${cart.totalItems} productos)`}
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path
                  d="M3 3H5L5.4 5M7 13H15L19 5H5.4M7 13L5.4 5M7 13L4.7 15.3C4.3 15.7 4.6 16.5 5.1 16.5H15M15 13V16.5M9 19.5C9.8 19.5 10.5 18.8 10.5 18S9.8 16.5 9 16.5 7.5 17.2 7.5 18 8.2 19.5 9 19.5ZM20 19.5C20.8 19.5 21.5 18.8 21.5 18S20.8 16.5 20 16.5 18.5 17.2 18.5 18 19.2 19.5 20 19.5Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              {cart.totalItems > 0 && <span className={styles.cartBadge}>{cart.totalItems}</span>}
            </Button>
          </div>
        </div>
      </header>

      {/* Room Scene */}
      <section className={styles.scene}>
        <div
          className={styles.sceneContainer}
          onPointerMove={useFullBleedLayout ? onScenePointerMove : undefined}
          onPointerLeave={useFullBleedLayout ? onScenePointerLeave : undefined}
        >
          {/* Background in-page when not full-bleed (full-bleed rooms use fixed layer behind header) */}
          {!useFullBleedLayout && (
            <div className={styles.sceneBackground}>
              <img
                src={room.media.src || "/placeholder.svg"}
                alt={room.media.alt || `Sala ${roomTitle}`}
                className={`${styles.sceneImage} ${imageLoaded ? styles.loaded : ""}`}
                onLoad={() => setImageLoaded(true)}
              />
              <div className={styles.sceneOverlay} />
            </div>
          )}

          {/* Product Hotspots — key includes x/y so duplicate productIds stay distinct */}
          {room.productHotspots.map((hotspot) => (
            <ProductHotspot
              key={`${hotspot.productId}-${hotspot.x}-${hotspot.y}`}
              hotspot={hotspot}
              dictionary={dictionary}
              locale={locale}
            />
          ))}

          {room.id === "taller" && <PatioNavButton href="/rooms/rituales" label={t("rooms.patioNav")} />}

          {/* Room Info */}
          <div className={styles.roomInfo}>
            <div className={styles.roomInfoContent}>
              <h2 className={styles.roomInfoTitle}>{roomTitle}</h2>
              {roomIntro && <p className={styles.roomInfoDescription}>{roomIntro}</p>}
            </div>
          </div>
        </div>
      </section>

      {/* Room Navigation */}
      <nav className={styles.roomNav}>
        <div className={styles.roomNavContent}>
          <Link href="/rooms/taller" className={styles.roomNavLink}>
            {t("rooms.taller")}
          </Link>
          <Link href="/rooms/cocina" className={styles.roomNavLink}>
            {t("rooms.cocina")}
          </Link>
          <Link href="/rooms/rituales" className={styles.roomNavLink}>
            {t("rooms.rituales")}
          </Link>
          <Link href="/rooms/regalos" className={styles.roomNavLink}>
            {t("rooms.regalos")}
          </Link>
        </div>
      </nav>

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        initialCart={cart}
        dictionary={dictionary}
        locale={locale}
      />
    </div>
  )
}
