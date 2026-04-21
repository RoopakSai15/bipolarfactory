import { testimonials } from '@/lib/data'
import styles from './Testimonials.module.css'

export default function Testimonials() {
  return (
    <section className={`section ${styles.section}`}>
      <div className="container">
        <p className="section-label">From Our Clients</p>
        <h2 className={`section-title`}>What They Say</h2>

        <div className={styles.grid}>
          {testimonials.map((t, i) => (
            <div key={i} className={styles.card}>
              <p className={styles.project}>{t.project}</p>
              <p className={styles.quote}>"{t.quote}"</p>
              <div className={styles.author}>
                <span className={styles.name}>{t.name}</span>
                <span className={styles.company}>{t.company}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
