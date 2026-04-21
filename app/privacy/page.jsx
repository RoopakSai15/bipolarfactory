import styles from './page.module.css'

export const metadata = {
  title: 'Privacy Policy — Bipolar Factory',
}

export default function PrivacyPage() {
  return (
    <div className={styles.page}>
      <div className="container">
        <p className="section-label">Legal</p>
        <h1 className={`display ${styles.heading}`}>Privacy Policy</h1>
        <div className={styles.content}>
          <p>Last updated: January 2024</p>
          <p>
            Bipolar Factory Private Limited ("we", "our", or "us") is committed
            to protecting your personal information. This policy outlines how we
            collect, use, and safeguard your data when you interact with our
            website or services.
          </p>
          <h2>Information We Collect</h2>
          <p>
            We collect information you voluntarily provide (such as contact form
            submissions) and basic analytics data to improve our website
            experience. We do not sell your personal information to third parties.
          </p>
          <h2>How We Use Your Information</h2>
          <p>
            Information submitted through our contact form is used solely to
            respond to your inquiry. We do not add you to marketing lists without
            explicit consent.
          </p>
          <h2>Contact</h2>
          <p>
            For any privacy-related questions, contact us at{' '}
            <a href="mailto:hello@bipolarfactory.com">hello@bipolarfactory.com</a>
          </p>
        </div>
      </div>
    </div>
  )
}