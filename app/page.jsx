// app/page.jsx
// This page is statically generated at build time (SSG)
// No 'use client', no dynamic exports — pure Server Component

import Hero from '@/components/sections/Hero'
import Services from '@/components/sections/Services'
import CaseStudies from '@/components/sections/CaseStudies'
import Testimonials from '@/components/sections/Testimonials'

export default function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <CaseStudies />
      <Testimonials />
    </>
  )
}
