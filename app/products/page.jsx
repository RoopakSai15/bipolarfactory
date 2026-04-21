// app/products/page.jsx
// SSG — statically generated at build time

import Link from 'next/link'
import { products } from '@/lib/data'
import styles from './page.module.css'

export const metadata = {
  title: 'Products — Bipolar Factory',
  description: 'Proprietary software products built by Bipolar Factory — OLY Store Sync, OLY Control Center, and Metawood.',
}

export default function ProductsPage() {
  return (
    <div className={styles.page}>
      <div className="container">

        {/* Header */}
        <div className={styles.pageHeader}>
          <p className="section-label">Built by Us</p>
          <h1 className={`section-title`}>Our Products</h1>
          <p className={styles.intro}>
            Alongside our client work, we build proprietary products that solve
            problems we believe the market hasn't addressed well enough yet.
          </p>
        </div>

        {/* Product cards */}
        <div className={styles.grid}>
          {products.map((product, i) => (
            <div key={product.id} className={styles.card}>
              {/* Card header */}
              <div className={styles.cardHeader}>
                <span className={styles.index}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="tag red">{product.tag}</span>
              </div>

              {/* Content */}
              <h2 className={styles.cardTitle}>{product.title}</h2>
              <p className={styles.cardDesc}>{product.description}</p>

              {/* Footer */}
              <div className={styles.cardFooter}>
                <span className={styles.comingSoon}>Learn More →</span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className={styles.ctaBlock}>
          <div className={styles.ctaLeft}>
            <p className="section-label">Have a product idea?</p>
            <h2 className={`display ${styles.ctaHeading}`}>
              We build things<br />that matter.
            </h2>
          </div>
          <div className={styles.ctaRight}>
            <p className={styles.ctaSub}>
              From rapid prototype to production-ready SaaS — we can take your
              idea from zero to shipped.
            </p>
            <Link href="/contact" className="btn btn-primary">
              Start a Conversation →
            </Link>
          </div>
        </div>

      </div>
    </div>
  )
}