import Link from 'next/link'
import { services } from '@/lib/data'
import styles from './Services.module.css'

export default function Services() {
  return (
    <section className={`section ${styles.services}`}>
      <div className="container">
        <div className={styles.header}>
          <p className="section-label">What We Do</p>
          <h2 className={`section-title ${styles.title}`}>
            Technology<br />Partnership
          </h2>
          <p className={styles.intro}>
            From ideation to deployment — we embed as your dedicated
            technology partner across every layer of the stack.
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
              <h3 className={styles.cardTitle}>{service.title}</h3>
              <p className={styles.cardDesc}>{service.description}</p>
            </div>
          ))}
        </div>

        <div className={styles.cta}>
          <Link href="/services" className="btn btn-outline">
            Explore Technology Partnership →
          </Link>
        </div>
      </div>
    </section>
  )
}
