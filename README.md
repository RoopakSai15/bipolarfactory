# Bipolar Factory - Website Redesign

A redesign of [bipolarfactory.com](https://www.bipolarfactory.com/) built as part of an AI Engineer interview assignment.

---

## My Take on Bipolar Factory

Bipolar Factory reminded me of a scrappier, more execution-focused version of Palantir — government-scale infrastructure (Bihar election counting, Kerala legislative streaming), enterprise retail analytics, sustainability portals — all out of Coimbatore. That breadth is unusual and it's actually their biggest strength. Their current site buries it under Wix scroll animations.

My goal was to let the *work* do the talking. Bold typography, confident whitespace, zero decorative motion. The palette - deep crimson, electric red, slate violet — reflects the weight of what they actually build: systems that run elections, track workers, manage waste at scale. It shouldn't feel like a generic SaaS landing page.

---

## Tech Decisions

**Next.js App Router (JS)** - App Router is the current standard. Server Components by default means most pages ship zero client-side JS unless they explicitly need it.

**SSG everywhere except contact** - Every page except `/contact` is statically generated at build time via the App Router's default behavior. Vercel serves them from CDN. Fast, free, scales to any traffic.

**`generateStaticParams` on case study slugs** - `/case-studies/[slug]` pre-renders every case study at build time. No server needed at runtime.

**Server Actions on the contact form** - No separate API route. The `handleContact` function runs server-side, keeping the client bundle lean.

**CSS Modules** - Scoped styles per component, zero class collisions, no runtime CSS-in-JS cost.

**`lib/data.js` as content layer** - All copy, projects, services, and testimonials live in one file. Rebranding this site for a different company (or my own portfolio) is a 10-minute swap.

---

## Stack

- Next.js 15 (App Router)
- JavaScript (no TypeScript)
- CSS Modules
- Tailwind CSS (utility tokens only)
- Vercel (deployment)

---

## Pages

| Route | Rendering | Description |
|---|---|---|
| `/` | SSG | Hero, Services, Case Studies, Testimonials |
| `/services` | SSG | Full services + products list |
| `/products` | SSG | Proprietary product cards |
| `/case-studies` | SSG | All case studies grid |
| `/case-studies/[slug]` | SSG | Individual case study detail |
| `/about` | SSG | Company story, values, location |
| `/contact` | SSR | Contact form with Server Action |
| `/privacy` | SSG | Privacy policy |

---

## Running Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Deployment

Deployed on Vercel. Push to `main` triggers automatic redeploy.

---

*Built by Roopak - April 2026*