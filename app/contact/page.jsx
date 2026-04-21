// app/contact/page.jsx
//
// KEY NEXT.JS CONCEPT: Server Actions
// The form uses a Server Action (handleContact) — no separate API route needed.
// When the form is submitted, Next.js calls this function on the server.
// The 'use server' directive marks it as a Server Action.
// For now it logs + returns a status. Wire up email (Resend/Nodemailer) later.

import ContactForm from './ContactForm'
import { siteConfig } from '@/lib/data'
import styles from './page.module.css'

export const metadata = {
  title: 'Contact — Bipolar Factory',
  description: 'Get in touch with Bipolar Factory for technology partnerships and project inquiries.',
}

// Server Action — runs on the server, not the browser
async function handleContact(formData) {
  'use server'

  const name    = formData.get('name')
  const email   = formData.get('email')
  const company = formData.get('company')
  const message = formData.get('message')

  // TODO: wire up email service (Resend, Nodemailer, etc.)
  // For now, log to server console
  console.log('Contact form submission:', { name, email, company, message })

  // Return success — ContactForm will handle UI feedback
  return { success: true }
}

export default function ContactPage() {
  return (
    <div className={styles.page}>
      <div className="container">
        <div className={styles.layout}>

          {/* Left: info */}
          <div className={styles.info}>
            <p className="section-label">Get In Touch</p>
            <h1 className={`display ${styles.heading}`}>
              Let's Build<br />Something.
            </h1>
            <p className={styles.sub}>
              Whether you have a project in mind, want to explore a
              partnership, or just want to say hello — we're here.
            </p>

            <div className={styles.details}>
              <div className={styles.detail}>
                <p className={styles.detailLabel}>Address</p>
                <p className={styles.detailValue}>{siteConfig.address}</p>
              </div>
              <div className={styles.detail}>
                <p className={styles.detailLabel}>Socials</p>
                <div className={styles.socials}>
                  <a href={siteConfig.socials.linkedin} target="_blank" rel="noopener noreferrer" className={styles.social}>LinkedIn ↗</a>
                  <a href={siteConfig.socials.twitter}  target="_blank" rel="noopener noreferrer" className={styles.social}>Twitter ↗</a>
                  <a href={siteConfig.socials.facebook} target="_blank" rel="noopener noreferrer" className={styles.social}>Facebook ↗</a>
                </div>
              </div>
            </div>
          </div>

          {/* Right: form — Client Component for interactivity */}
          <ContactForm action={handleContact} />

        </div>
      </div>
    </div>
  )
}
