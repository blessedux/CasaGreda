import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { getTiendaProductBySlug, listTiendaProducts } from "@/lib/evershop/catalog"
import { everShopProductUrl, everShopStoreHomeUrl } from "@/lib/evershop/urls"
import { isEverShopStoreConfigured } from "@/lib/evershop/config"
import styles from "./detail.module.css"

interface Props {
  params: { slug: string }
}

export function generateStaticParams() {
  return listTiendaProducts().map((p) => ({ slug: p.slug }))
}

export function generateMetadata({ params }: Props): Metadata {
  const product = getTiendaProductBySlug(params.slug)
  if (!product) return { title: "Producto | Casa Greda" }
  return {
    title: `${product.name} | Casa Greda`,
    description: product.shortDescription,
  }
}

export default function TiendaProductPage({ params }: Props) {
  const product = getTiendaProductBySlug(params.slug)
  if (!product) notFound()

  const buyUrl = everShopProductUrl(product.urlKey)
  const storeUrl = everShopStoreHomeUrl()
  const storeConfigured = isEverShopStoreConfigured()

  return (
    <main className={styles.main}>
      <Link href="/tienda" className={styles.backLink}>
        ← Volver a la tienda
      </Link>

      <div className={styles.detailLayout}>
        <div className={styles.detailImageWrap}>
          <Image
            className={styles.detailImage}
            src={product.imageSrc}
            alt=""
            width={640}
            height={480}
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
          />
        </div>

        <div className={styles.detailBody}>
          <h1 className={styles.title}>{product.name}</h1>
          <p className={styles.description}>{product.shortDescription}</p>
          {product.priceHint && <p className={styles.meta}>{product.priceHint}</p>}

          {!storeConfigured && (
            <p className={styles.notice}>
              Falta configurar la URL pública de EverShop (<code>NEXT_PUBLIC_EVERSHOP_STORE_URL</code>) para habilitar el
              botón de compra.
            </p>
          )}

          <div className={styles.ctaRow}>
            {buyUrl ? (
              <a href={buyUrl} className={styles.ctaPrimary} target="_blank" rel="noopener noreferrer">
                Comprar en EverShop
              </a>
            ) : (
              <span className={styles.ctaDisabled}>Comprar (configura la URL de tienda)</span>
            )}
            {storeUrl && (
              <a href={storeUrl} className={styles.ctaSecondary} target="_blank" rel="noopener noreferrer">
                Ver toda la tienda
              </a>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
