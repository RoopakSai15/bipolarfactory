import Link from 'next/link'
import { siteConfig, navLinks } from '@/lib/data'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        {/* Top row */}
        <div className={styles.top}>
          <div className={styles.brand}>
            <span className={styles.logoMark}>BF</span>
            <p className={styles.tagline}>
              Innovations of tomorrow,<br />delivered today.
            </p>
          </div>

          <div className={styles.links}>
            <p className={styles.colLabel}>Navigation</p>
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className={styles.link}>
                {link.label}
              </Link>
            ))}
          </div>

          <div className={styles.contact}>
            <p className={styles.colLabel}>Find Us</p>
            <p className={styles.address}>{siteConfig.address}</p>
            <div className={styles.socials}>
              <a href={siteConfig.socials.linkedin} target="_blank" rel="noopener noreferrer" className={styles.social}>LinkedIn</a>
              <a href={siteConfig.socials.twitter} target="_blank" rel="noopener noreferrer" className={styles.social}>Twitter</a>
              <a href={siteConfig.socials.facebook} target="_blank" rel="noopener noreferrer" className={styles.social}>Facebook</a>
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div className={styles.bottom}>
          <p className={styles.copy}>© 2024 Bipolar Factory Private Limited. All Rights Reserved.</p>
          <Link href="/privacy" className={styles.privacy}>Privacy Policy</Link>
        </div>
      </div>
    </footer>
  )
}
