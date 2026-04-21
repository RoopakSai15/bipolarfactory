// app/services/page.jsx
// SSG — no dynamic data, renders at build time

import Link from 'next/link'
import { services, products } from '@/lib/data'
import styles from './page.module.css'

export const metadata = {
  title: 'Services & Products — Bipolar Factory',
  description: 'Technical consulting, custom development, digital transformation, research, and proprietary products.',
}

export default function ServicesPage() {
  return (
    <div className={styles.page}>
      <div className="container">

        {/* Services */}
        <div className={styles.pageHeader}>
          <p className="section-label">Technology Partnership</p>
          <h1 className={`section-title`}>What We Do</h1>
          <p className={styles.intro}>
            We embed as your dedicated technology partner — from ideation
            through deployment across every layer of the stack.
          </p>
        </div>

        <div className={styles.grid}>
          {services.map((service, i) => (
            <div key={service.id} className={styles.card}>
              <div className={styles.cardTop}>
                <span className={styles.index}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="tag">{service.tag}</span>
              </div>
              <h2 className={styles.cardTitle}>{service.title}</h2>
              <p className={styles.cardDesc}>{service.description}</p>
            </div>
          ))}
        </div>

        {/* Products */}
        <div className={styles.productsHeader}>
          <p className="section-label">Proprietary Products</p>
          <h2 className={`section-title`}>Built by Us</h2>
        </div>

        <div className={styles.productList}>
          {products.map((product, i) => (
            <div key={product.id} className={styles.productRow}>
              <span className={styles.productNum}>
                {String(i + 1).padStart(2, '0')}
              </span>
              <div>
                <h3 className={styles.productTitle}>{product.title}</h3>
                <p className={styles.productDesc}>{product.description}</p>
              </div>
              <span className={`tag red`}>{product.tag}</span>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className={styles.ctaBlock}>
          <h2 className={`display ${styles.ctaHeading}`}>
            Ready to build something?
          </h2>
          <Link href="/contact" className="btn btn-primary">
            Get in Touch →
          </Link>
        </div>

      </div>
    </div>
  )
}
