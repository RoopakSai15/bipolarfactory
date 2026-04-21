// app/about/page.jsx
// SSG — no dynamic data, renders at build time

import Link from 'next/link'
import { stats } from '@/lib/data'
import styles from './page.module.css'

export const metadata = {
  title: 'About — Bipolar Factory',
  description: 'We are a collective of forward-thinking minds from Coimbatore, India — building technology that matters at scale.',
}

const values = [
  {
    index: '01',
    title: 'Execution over Eloquence',
    description:
      'We care more about what ships than what sounds good in a deck. Ideas are cheap — working software is the deliverable.',
  },
  {
    index: '02',
    title: 'Breadth as a Feature',
    description:
      'We have built for election commissions, retail chains, and decentralised platforms. That range is not accidental — it makes us sharper.',
  },
  {
    index: '03',
    title: 'Technology for Society',
    description:
      'Our best work isn\'t just technically impressive — it makes something more transparent, more accessible, or more fair.',
  },
  {
    index: '04',
    title: 'Partners, Not Vendors',
    description:
      'We embed into your problem. We ask hard questions. We push back when we need to. That\'s what a partner does.',
  },
]

export default function AboutPage() {
  return (
    <div className={styles.page}>
      <div className="container">

        {/* Hero statement */}
        <div className={styles.hero}>
          <p className="section-label">About Us</p>
          <h1 className={`display ${styles.heading}`}>
            We build the hard<br />
            <span className={styles.accent}>things.</span>
          </h1>
        </div>

        {/* Mission block */}
        <div className={styles.mission}>
          <div className={styles.missionLeft}>
            <p className="section-label">Who We Are</p>
          </div>
          <div className={styles.missionRight}>
            <p className={styles.missionText}>
              Bipolar Factory is a dedicated technology partner headquartered in
              Coimbatore, Tamil Nadu. We are a collective of engineers, designers,
              and strategists driven by a singular purpose — to harness the power
              of technology for the betterment of society.
            </p>
            <p className={styles.missionText}>
              We've built live-streaming infrastructure for state legislative elections,
              automated vote counting systems for Bihar, real-time footfall analytics
              for national retail chains, and worker tracking for industrial operations.
              The range is wide because hard problems don't stay in one lane.
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className={styles.statsBar}>
          {stats.map((stat, i) => (
            <div key={i} className={styles.stat}>
              <span className={styles.statValue}>{stat.value}</span>
              <span className={styles.statLabel}>{stat.label}</span>
            </div>
          ))}
        </div>

        {/* Values */}
        <div className={styles.valuesSection}>
          <p className="section-label">How We Work</p>
          <h2 className={`section-title`}>Our Values</h2>
          <div className={styles.valuesGrid}>
            {values.map((v) => (
              <div key={v.index} className={styles.valueCard}>
                <span className={styles.valueIndex}>{v.index}</span>
                <h3 className={styles.valueTitle}>{v.title}</h3>
                <p className={styles.valueDesc}>{v.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Location block */}
        <div className={styles.locationBlock}>
          <div className={styles.locationLeft}>
            <p className="section-label">Where We Are</p>
            <h2 className={`display ${styles.locationHeading}`}>
              Coimbatore,<br />Tamil Nadu.
            </h2>
            <p className={styles.locationSub}>
              Built in South India. Deployed at national scale.
            </p>
          </div>
          <div className={styles.locationRight}>
            <p className={styles.address}>
              Bipolar Factory Private Limited<br />
              2/118, First Floor, Nehru Nagar<br />
              Koundampalayam Road, Edayarpalayam<br />
              Coimbatore, Tamil Nadu 641025
            </p>
            <div className={styles.locationActions}>
              <Link href="/contact" className="btn btn-primary">
                Get in Touch →
              </Link>
              <a
                href="https://bipolarfactory.zohorecruit.in/jobs/Careers"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                We're Hiring
              </a>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}