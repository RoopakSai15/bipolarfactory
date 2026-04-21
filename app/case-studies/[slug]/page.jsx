// app/case-studies/[slug]/page.jsx
//
// KEY NEXT.JS CONCEPT: generateStaticParams
// At build time, Next.js calls this function to know which slugs exist.
// It then pre-renders each one as a static HTML file.
// Result: /case-studies/bihar-election, /case-studies/max-stores-footfall, etc.
// All served from CDN — zero server needed.

import { notFound } from 'next/navigation'
import Link from 'next/link'
import { caseStudies } from '@/lib/data'
import styles from './page.module.css'

// Tell Next.js which slugs to pre-render
export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }))
}

// Generate metadata per page
export function generateMetadata({ params }) {
  const study = caseStudies.find((s) => s.slug === params.slug)
  if (!study) return {}
  return {
    title: `${study.title} — Bipolar Factory`,
    description: study.outcome,
  }
}

const tagColorMap = {
  Government:   'red',
  Retail:       '',
  Industrial:   'rose',
  Sustainability: 'purple',
}

export default function CaseStudyPage({ params }) {
  const study = caseStudies.find((s) => s.slug === params.slug)

  // If slug doesn't exist, show 404
  if (!study) notFound()

  return (
    <div className={styles.page}>
      <div className="container">
        {/* Back link */}
        <Link href="/case-studies" className={styles.back}>
          ← Case Studies
        </Link>

        {/* Header */}
        <div className={styles.header}>
          <span className={`tag ${tagColorMap[study.tag] || ''}`}>
            {study.tag}
          </span>
          <h1 className={`display ${styles.title}`}>{study.title}</h1>
          <p className={styles.client}>{study.client}</p>
        </div>

        <div className={styles.divider} />

        {/* Content */}
        <div className={styles.body}>
          <div className={styles.outcome}>
            <p className="section-label">Outcome</p>
            <p className={styles.outcomeText}>{study.outcome}</p>
          </div>
          <div className={styles.description}>
            <p className="section-label">Overview</p>
            <p className={styles.descText}>{study.description}</p>
          </div>
        </div>

        {/* Testimonial if available */}
        {study.testimonial && (
          <div className={styles.testimonial}>
            <p className={styles.quote}>"{study.testimonial.quote}"</p>
            <div className={styles.author}>
              <span className={styles.name}>{study.testimonial.name}</span>
              <span className={styles.company}>{study.testimonial.company}</span>
            </div>
          </div>
        )}

        {/* Nav to other studies */}
        <div className={styles.moreLabel}>
          <p className="section-label">More Case Studies</p>
        </div>
        <div className={styles.more}>
          {caseStudies
            .filter((s) => s.slug !== study.slug)
            .slice(0, 2)
            .map((s) => (
              <Link key={s.slug} href={`/case-studies/${s.slug}`} className={styles.moreCard}>
                <span className={`tag ${tagColorMap[s.tag] || ''}`}>{s.tag}</span>
                <h3 className={styles.moreTitle}>{s.title}</h3>
                <span className={styles.moreArrow}>→</span>
              </Link>
            ))}
        </div>
      </div>
    </div>
  )
}
