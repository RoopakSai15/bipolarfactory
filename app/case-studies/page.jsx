// app/case-studies/page.jsx
// SSG — statically generated, no dynamic data needed

import Link from 'next/link'
import { caseStudies } from '@/lib/data'
import styles from './page.module.css'

export const metadata = {
  title: 'Case Studies — Bipolar Factory',
  description: 'Real-world projects across government, retail, industrial, and sustainability sectors.',
}

const tagColorMap = {
  Government:   'red',
  Retail:       '',
  Industrial:   'rose',
  Sustainability: 'purple',
}

export default function CaseStudiesPage() {
  return (
    <div className={styles.page}>
      <div className="container">
        {/* Page header */}
        <div className={styles.pageHeader}>
          <p className="section-label">Our Work</p>
          <h1 className={`section-title ${styles.heading}`}>Case Studies</h1>
          <p className={styles.intro}>
            From electoral infrastructure to retail analytics — problems at scale,
            solved with precision.
          </p>
        </div>

        {/* Cards grid */}
        <div className={styles.grid}>
          {caseStudies.map((study) => (
            <Link
              key={study.slug}
              href={`/case-studies/${study.slug}`}
              className={styles.card}
            >
              <div className={styles.cardTop}>
                <span className={`tag ${tagColorMap[study.tag] || ''}`}>
                  {study.tag}
                </span>
              </div>
              <h2 className={styles.cardTitle}>{study.title}</h2>
              <p className={styles.cardClient}>{study.client}</p>
              <p className={styles.cardOutcome}>{study.outcome}</p>
              <span className={styles.readMore}>Read Case Study →</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
