import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { listTiendaProducts } from "@/lib/evershop/catalog"
import { everShopProductUrl, everShopStoreHomeUrl } from "@/lib/evershop/urls"
import { isEverShopStoreConfigured } from "@/lib/evershop/config"
import styles from "./tienda.module.css"

export const metadata: Metadata = {
  title: "Tienda | Casa Greda",
  description: "Cerámica de greda — compra en nuestra tienda en línea.",
}

export default function TiendaPage() {
  const products = listTiendaProducts()
  const storeConfigured = isEverShopStoreConfigured()
  const storeUrl = everShopStoreHomeUrl()

  return (
    <main className={styles.main}>
      <h1 className={styles.title}>Tienda</h1>
      <p className={styles.subtitle}>Piezas hechas a mano. El pago y el envío se completan en nuestra tienda EverShop.</p>

      {!storeConfigured && (
        <p className={styles.notice}>
          Configura <code>NEXT_PUBLIC_EVERSHOP_STORE_URL</code> en Vercel (URL pública HTTPS de tu EverShop) para activar los
          enlaces de compra.
        </p>
      )}

      {storeConfigured && storeUrl && (
        <p className={styles.notice}>
          ¿Ya conoces el catálogo completo?{" "}
          <a href={storeUrl} className={styles.ctaSecondary} target="_blank" rel="noopener noreferrer">
            Abrir tienda EverShop
          </a>
        </p>
      )}

      <div className={styles.grid}>
        {products.map((p) => {
          const buyUrl = everShopProductUrl(p.urlKey)
          return (
            <article key={p.slug} className={styles.card}>
              <Link href={`/tienda/${p.slug}`} className={styles.cardImageWrap}>
                <Image
                  className={styles.cardImage}
                  src={p.imageSrc}
                  alt=""
                  width={400}
                  height={300}
                  sizes="(max-width: 768px) 100vw, 280px"
                />
              </Link>
              <div className={styles.cardBody}>
                <h2 className={styles.cardTitle}>{p.name}</h2>
                <p className={styles.cardDesc}>{p.shortDescription}</p>
                {p.priceHint && <p className={styles.cardMeta}>{p.priceHint}</p>}
                <Link href={`/tienda/${p.slug}`} className={styles.cardLink}>
                  Ver detalle
                </Link>
                {buyUrl && (
                  <a href={buyUrl} className={styles.cardLink} target="_blank" rel="noopener noreferrer">
                    Comprar en EverShop
                  </a>
                )}
              </div>
            </article>
          )
        })}
      </div>
    </main>
  )
}
