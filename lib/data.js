// ─────────────────────────────────────────────
// BIPOLAR FACTORY — Content Layer
// To rebrand: swap out content below, touch nothing else
// ─────────────────────────────────────────────

export const siteConfig = {
  name: "Bipolar Factory",
  tagline: "Innovations of tomorrow,\ndelivered today.",
  subtagline:
    "We are a collective of forward-thinking minds driven by a singular purpose — to harness the power of technology for the betterment of society.",
  address:
    "2/118, First Floor, Nehru Nagar, Koundampalayam Road, Edayarpalayam, Coimbatore, Tamil Nadu 641025",
  email: "hello@bipolarfactory.com",
  socials: {
    linkedin: "https://www.linkedin.com/company/31221841/",
    twitter: "https://twitter.com/bipolarfactory",
    facebook: "https://www.facebook.com/bipolarfactory",
  },
};

export const navLinks = [
  { label: "Services", href: "/services" },
  { label: "Products", href: "/products" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "About", href: "/about" },
  { label: "Careers", href: "https://bipolarfactory.zohorecruit.in/jobs/Careers", external: true },
];

export const services = [
  {
    id: "consulting",
    title: "Technical Consulting",
    description:
      "Strategies tailored to your unique business challenges. We diagnose, prescribe, and execute.",
    tag: "Strategy",
  },
  {
    id: "digital-transformation",
    title: "Digital Transformation",
    description:
      "Redefine how you operate and deliver value to your customers with comprehensive transformation strategies.",
    tag: "Operations",
  },
  {
    id: "custom-dev",
    title: "Custom Application Development",
    description:
      "Bespoke applications meticulously crafted to fit your business needs and exceed expectations.",
    tag: "Engineering",
  },
  {
    id: "research",
    title: "Research & Development",
    description:
      "Dedicated research services diving deep into tech trends and emerging fields to give you the competitive edge.",
    tag: "Innovation",
  },
  {
    id: "design",
    title: "Design Services",
    description:
      "Interfaces and experiences that feel as good as they perform. Design as a competitive advantage.",
    tag: "Design",
  },
  {
    id: "prototyping",
    title: "Rapid Prototyping",
    description:
      "From concept to working prototype fast. Validate your ideas before you commit to building.",
    tag: "Speed",
  },
];

export const products = [
  {
    id: "oly-store-sync",
    title: "OLY Store Sync",
    description:
      "Unlock the full potential of your video security network with this revolutionary SaaS product.",
    tag: "SaaS",
  },
  {
    id: "oly-control-center",
    title: "OLY Control Center",
    description:
      "A Video Management System unlike anything that has ever worked for you.",
    tag: "Enterprise",
  },
  {
    id: "metawood",
    title: "Metawood",
    description:
      "A gamified streaming platform and a decentralised creator economy rolled into one.",
    tag: "Web3",
  },
];

export const caseStudies = [
  {
    slug: "bihar-election",
    title: "Automated Vote Counting",
    client: "Bihar State Election Commission",
    tag: "Government",
    outcome: "Transparent, accurate counting for a state-level democratic process.",
    description:
      "How we helped the Bihar state election commission provide a transparent and efficient vote counting process using custom automation software.",
    testimonial: {
      quote:
        "Their solution ensured accuracy and efficiency in a critical democratic process.",
      name: "Gajapathy Chakravarthy",
      company: "iNET Secure Labs",
    },
  },
  {
    slug: "kerala-legislative",
    title: "Live Streaming — Kerala Legislature",
    client: "Kerala Legislative Assembly",
    tag: "Government",
    outcome: "Real-time broadcast infrastructure for state election coverage in 2021.",
    description:
      "Built and deployed live streaming software to cover the Kerala Legislative Assembly Elections 2021 with reliability at scale.",
    testimonial: null,
  },
  {
    slug: "max-stores-footfall",
    title: "Real-time Footfall Analytics",
    client: "Max Stores",
    tag: "Retail",
    outcome: "Live customer movement data across retail locations.",
    description:
      "Deployed real-time footfall analytics infrastructure for Max Stores, enabling data-driven decisions on store layout, staffing, and operations.",
    testimonial: null,
  },
  {
    slug: "wota-worker-tracking",
    title: "Worker Operations & Tracking",
    client: "WoTA — Coimbatore Weaving Units",
    tag: "Industrial",
    outcome: "Indoor GPS precision boosted worker productivity in weaving operations.",
    description:
      "Built an indoor GPS-based worker tracking application for weaving units in Coimbatore, bringing new operational precision.",
    testimonial: {
      quote:
        "It has not only enhanced worker productivity but also brought a new level of precision to our operations.",
      name: "Elavarasu Arumugham",
      company: "WoTA",
    },
  },
  {
    slug: "epr-waste-management",
    title: "EPR Portal — Waste Management",
    client: "Zigma",
    tag: "Sustainability",
    outcome: "Modernised waste management operations through digital infrastructure.",
    description:
      "Developed an Extended Producer Responsibility (EPR) portal for Zigma, streamlining compliance and waste management services.",
    testimonial: {
      quote:
        "Their expertise in digital solutions has significantly elevated our operational efficiency and environmental impact.",
      name: "Boopathy Dharmaraj",
      company: "Zigma",
    },
  },
];

export const testimonials = caseStudies
  .filter((c) => c.testimonial !== null)
  .map((c) => ({ ...c.testimonial, project: c.title }));

export const stats = [
  { value: "8+", label: "Years Operating" },
  { value: "20+", label: "Projects Delivered" },
  { value: "5+", label: "Industries Served" },
  { value: "3", label: "Proprietary Products" },
];
