import Link from 'next/link'
import { stats } from '@/lib/data'
import styles from './Hero.module.css'

// This is a Server Component — no 'use client' needed
export default function Hero() {
  return (
    <section className={styles.hero}>
      {/* Grid texture overlay */}
      <div className={styles.grid} aria-hidden="true" />

      <div className={styles.inner}>
        {/* Eyebrow */}
        <p className={`section-label ${styles.eyebrow}`}>
          Dedicated Technology Partner
        </p>

        {/* Main headline */}
        <h1 className={`display ${styles.headline}`}>
          <span className={styles.line1}>Innovations</span>
          <span className={styles.line2}>of tomorrow,</span>
          <span className={styles.line3}>
            delivered <em className={styles.accent}>today.</em>
          </span>
        </h1>

        {/* Sub copy */}
        <p className={styles.sub}>
          We are a collective of forward-thinking minds driven by a singular
          purpose — to harness the power of technology for the betterment of
          society.
        </p>

        {/* CTAs */}
        <div className={styles.actions}>
          <Link href="/case-studies" className="btn btn-primary">
            See Our Work →
          </Link>
          <Link href="/services" className="btn btn-outline">
            What We Do
          </Link>
        </div>

        {/* Stats bar */}
        <div className={styles.statsBar}>
          {stats.map((stat, i) => (
            <div key={i} className={styles.stat}>
              <span className={styles.statValue}>{stat.value}</span>
              <span className={styles.statLabel}>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Decorative side label */}
      <p className={styles.sideLabel} aria-hidden="true">
        Coimbatore · Tamil Nadu · India
      </p>
    </section>
  )
}
