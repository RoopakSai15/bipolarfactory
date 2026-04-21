import Link from 'next/link'
import { caseStudies } from '@/lib/data'
import styles from './CaseStudies.module.css'

const tagColorMap = {
  Government:   'red',
  Retail:       'violet',
  Industrial:   'rose',
  Sustainability: 'purple',
}

export default function CaseStudies() {
  return (
    <section className={`section ${styles.section}`}>
      <div className="container">
        <div className={styles.header}>
          <p className="section-label">Spotlight on Success</p>
          <h2 className={`section-title`}>Case Studies</h2>
        </div>

        <div className={styles.list}>
          {caseStudies.map((study, i) => (
            <Link
              key={study.slug}
              href={`/case-studies/${study.slug}`}
              className={styles.row}
            >
              <span className={styles.num}>
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className={styles.meta}>
                <h3 className={styles.rowTitle}>{study.title}</h3>
                <p className={styles.client}>{study.client}</p>
              </div>
              <p className={styles.outcome}>{study.outcome}</p>
              <span className={`tag ${tagColorMap[study.tag] || ''}`}>
                {study.tag}
              </span>
              <span className={styles.arrow}>→</span>
            </Link>
          ))}
        </div>

        <div className={styles.cta}>
          <Link href="/case-studies" className="btn btn-outline">
            All Case Studies →
          </Link>
        </div>
      </div>
    </section>
  )
}
