'use client'

// ContactForm.jsx — 'use client' because we need useState for feedback
// The actual form action (handleContact) is a Server Action passed as a prop

import { useState } from 'react'
import styles from './ContactForm.module.css'

export default function ContactForm({ action }) {
  const [status, setStatus] = useState('idle') // idle | loading | success | error

  async function handleSubmit(e) {
    e.preventDefault()
    setStatus('loading')

    try {
      const formData = new FormData(e.target)
      const result = await action(formData)
      if (result?.success) {
        setStatus('success')
        e.target.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <div className={styles.formWrapper}>
      {status === 'success' ? (
        <div className={styles.successState}>
          <span className={styles.successIcon}>✓</span>
          <h3 className={styles.successTitle}>Message Received</h3>
          <p className={styles.successSub}>
            We'll get back to you within 1–2 business days.
          </p>
          <button
            className="btn btn-outline"
            onClick={() => setStatus('idle')}
          >
            Send Another
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.row}>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="name">Name</label>
              <input
                className={styles.input}
                id="name"
                name="name"
                type="text"
                placeholder="Your name"
                required
              />
            </div>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="email">Email</label>
              <input
                className={styles.input}
                id="email"
                name="email"
                type="email"
                placeholder="you@company.com"
                required
              />
            </div>
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="company">Company</label>
            <input
              className={styles.input}
              id="company"
              name="company"
              type="text"
              placeholder="Your company (optional)"
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="message">Message</label>
            <textarea
              className={`${styles.input} ${styles.textarea}`}
              id="message"
              name="message"
              placeholder="Tell us about your project..."
              rows={6}
              required
            />
          </div>

          {status === 'error' && (
            <p className={styles.errorMsg}>
              Something went wrong. Please try again.
            </p>
          )}

          <button
            type="submit"
            className="btn btn-primary"
            disabled={status === 'loading'}
          >
            {status === 'loading' ? 'Sending...' : 'Send Message →'}
          </button>
        </form>
      )}
    </div>
  )
}
