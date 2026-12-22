import type { Metadata } from "next";
import DubaiPageLayout, { type DubaiPageContent } from "@/components/commonui/DubaiPageLayout";
import { buildDubaiPageSchema } from "@/lib/dubaiSchema";

const PAGE_URL = "https://getsayyan.com/web-developer-dubai";

export const metadata: Metadata = {
  title: {
    absolute: "Freelance Web Developer in Dubai | React & Next.js Expert | Sayyan",
  },
  description:
    "Hire a freelance web developer in Dubai for fast, custom React & Next.js websites, e-commerce & web apps. Fixed AED pricing. UAE WhatsApp: +971 58 810 3378.",
  keywords: [
    "freelance web developer in Dubai",
    "web developer Dubai",
    "freelance web developer Dubai",
    "software developer Dubai",
    "hire web developer Dubai",
    "React developer Dubai",
    "Next.js developer Dubai",
    "website developer Dubai",
    "custom web development Dubai",
  ],
  alternates: {
    canonical: PAGE_URL,
    languages: {
      "en-AE": PAGE_URL,
    },
  },
  other: {
    "geo.region": "AE-DU",
    "geo.placename": "Dubai",
  },
  openGraph: {
    title: "Freelance Web Developer in Dubai | React & Next.js | Sayyan",
    description:
      "Custom websites, e-commerce & React/Next.js web apps for Dubai businesses. Fixed AED pricing & direct WhatsApp support: +971 58 810 3378.",
    url: PAGE_URL,
    siteName: "Sayyan – Freelance Web Developer in Dubai",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Freelance Web Developer in Dubai | Sayyan",
    description:
      "Hire a freelance web developer in Dubai for React, Next.js & e-commerce. UAE: +971 58 810 3378.",
  },
};

const faqs = [
  {
    q: "Why hire a freelance web developer in Dubai instead of a large agency?",
    a: "When you hire me directly, 100% of your budget goes into engineering and design rather than agency account managers and office overhead. You communicate directly on WhatsApp (+971 58 810 3378) or Google Meet in Dubai time (GST), get fixed-fee AED milestone pricing, and launch faster with clean React and Next.js code.",
  },
  {
    q: "How much does a custom business website cost in Dubai?",
    a: "Starter landing pages and corporate brochures in Dubai start at AED 1,500–2,500. Multi-page Next.js company websites with CMS and local Dubai SEO range from AED 3,000–5,500, while custom e-commerce stores and SaaS dashboards start from AED 6,000+ depending on scope.",
  },
  {
    q: "Can we meet online or coordinate in Dubai working hours?",
    a: "Yes. I align my daily schedule with Dubai Standard Time (GST, 9:00 AM – 7:00 PM) and respond quickly on UAE WhatsApp (+971 58 810 3378) and calls. Weekly sprint reviews via Google Meet or Zoom keep every stakeholder updated.",
  },
  {
    q: "Do you build bilingual English/Arabic websites for Dubai businesses?",
    a: "Yes. I engineer Next.js websites with full RTL (right-to-left) Arabic layout support alongside English, localized metadata, and UAE payment gateways such as Stripe UAE, Telr, Network International, and Tabby.",
  },
];

const content: DubaiPageContent = {
  breadcrumb: "Freelance Web Developer in Dubai",
  h1Prefix: "FREELANCE WEB DEVELOPER IN",
  h1Highlight: "DUBAI, UAE",
  introParagraphs: [
    "Searching for a reliable freelance web developer in Dubai who writes clean, scalable code without inflated agency retainers? I am Muhammed Sayyan E, a full-stack React and Next.js engineer building high-converting websites, online stores, and custom business software for founders and companies across Dubai, United Arab Emirates.",
    "Whether your company operates out of Business Bay, DIFC, Dubai Marina, JLT, Deira, Al Quoz, or Dubai Internet City, your website is often the first touchpoint for high-value clients. Slow WordPress templates lose leads before the page even finishes loading. I engineer bespoke Next.js and React platforms optimized for sub-2-second loads, Dubai local SEO, and mobile-first conversion.",
    "You get direct 1-on-1 collaboration via UAE WhatsApp (+971 58 810 3378), transparent AED milestone pricing, and production-tested architecture trusted by GCC engineering firms, luxury jewelry retailers, and healthcare clinics.",
  ],
  whyHeading: "Why Dubai Startups & SMEs Choose Direct Freelance Engineering",
  whyPoints: [
    "Zero agency middlemen — speak directly with the senior developer building your website",
    "Fixed-fee AED quotes with clear deliverables and milestone payments before writing a single line of code",
    "Sub-2.5s Core Web Vitals using Next.js static generation, WebP imagery, and semantic HTML",
    "Full Dubai local SEO setup: JSON-LD structured data, geo meta tags, and Google Business alignment",
    "Seamless UAE integrations: Telr, Stripe UAE, Tabby, Tamara, WhatsApp ordering, and CRM webhooks",
    "Dual support lines: UAE (+971 58 810 3378) and India studio (+91 80862 32426) for reliable continuity",
  ],
  servicesHeading: "Web Development Services Tailored for Dubai Businesses",
  services: [
    {
      title: "Corporate & Lead-Gen Websites",
      desc: "Fast, authoritative websites for Dubai real estate brokerages, consultancies, clinics, logistics companies, and hospitality brands designed to capture WhatsApp and form leads.",
    },
    {
      title: "Custom E-Commerce Storefronts",
      desc: "AED checkout flows, Arabic/English product catalogs, inventory sync, and conversion-focused product pages built on Next.js without sluggish plugin bloat.",
    },
    {
      title: "SaaS, Dashboards & Internal Portals",
      desc: "Role-based booking portals, POS billing dashboards, warehouse inventory trackers, and client handover portals powered by React, TypeScript, Node.js, and PostgreSQL.",
    },
    {
      title: "Technical SEO & Speed Rescue",
      desc: "Migrating slow legacy sites in Dubai to modern Next.js architecture, fixing Core Web Vitals, and implementing clean schema markup to outrank local competitors.",
    },
  ],
  deepDiveHeading: "Built for Dubai’s Competitive Digital Market",
  deepDiveParagraphs: [
    "Dubai is one of the fastest-moving commercial hubs in the Middle East. Buyers searching on mobile across Sheikh Zayed Road or Downtown Dubai expect instant speed, crisp typography, and effortless WhatsApp or online inquiry flows. If your competitor's site loads in 1.2 seconds and yours takes 5 seconds, you lose the inquiry before your pitch is read.",
    "Every platform I deliver for Dubai clients follows strict engineering discipline: TypeScript type safety, modular React components, clean REST API error handling, and search-engine-friendly server-rendered HTML. Instead of locking you into proprietary page builders, you own 100% of your Git repository, domain, and cloud deployment.",
  ],
  processHeading: "4-Step Delivery Process for Dubai Clients",
  processSteps: [
    {
      step: "01 / Discovery",
      title: "Dubai Time Strategy Call",
      desc: "A focused 30-minute Google Meet or WhatsApp call to map your target audience, AED budget, and must-have integrations.",
    },
    {
      step: "02 / Architecture",
      title: "Wireframe & Fixed Quote",
      desc: "You receive a clear timeline, UI direction, and locked fixed-fee AED proposal with zero surprise hourly invoices.",
    },
    {
      step: "03 / Engineering",
      title: "Weekly Staging Demos",
      desc: "Your React / Next.js application is built in modular milestones with a live staging URL you can test on mobile anytime.",
    },
    {
      step: "04 / Launch",
      title: "SEO Verification & Handover",
      desc: "Full sitemap submission, Lighthouse speed check, SSL & domain cutover, plus ongoing post-launch support.",
    },
  ],
  pricingHeading: "Transparent Website Pricing in Dubai (AED)",
  pricingNote: "Fixed-fee milestone packages with full source-code ownership and zero hidden retainers.",
  pricingTiers: [
    {
      name: "Business Launch",
      price: "AED 1,800",
      timeline: "7–10 Days Delivery",
      features: [
        "Up to 5 custom Next.js pages",
        "Mobile-first responsive UI",
        "WhatsApp UAE & contact form routing",
        "On-page Dubai SEO & JSON-LD schema",
      ],
    },
    {
      name: "Growth & E-Commerce",
      price: "AED 4,500",
      timeline: "2–4 Weeks Delivery",
      features: [
        "Custom catalog or 10+ dynamic pages",
        "AED payment gateway / WhatsApp checkout",
        "CMS / Admin dashboard management",
        "Analytics, pixel & Core Web Vitals tuning",
      ],
    },
    {
      name: "Custom Web App / SaaS",
      price: "AED 8,500+",
      timeline: "4–8 Weeks Delivery",
      features: [
        "Full-stack React, Next.js & Node.js",
        "PostgreSQL / MongoDB database design",
        "Role-based auth & third-party APIs",
        "Dedicated post-launch technical support",
      ],
    },
  ],
  faqHeading: "Dubai Web Development FAQs",
  faqs,
  ctaPrimaryLabel: "Book Your Dubai Project Discovery Call",
  relatedLinks: [
    { href: "/software-developer-dubai", label: "Software Developer in Dubai" },
    { href: "/mobile-app-developer-dubai", label: "Mobile App Developer Dubai" },
    { href: "/web-developer-uae", label: "Web Developer in UAE" },
    { href: "/web-developer-abu-dhabi", label: "Web Developer in Abu Dhabi" },
    { href: "/web-developer-sharjah", label: "Web Developer in Sharjah" },
    { href: "/ecommerce-website-development-dubai", label: "E-Commerce Website Dubai" },
    { href: "/react-nextjs-developer-dubai", label: "React & Next.js Developer Dubai" },
    { href: "/website-development-cost-dubai", label: "Website Cost in Dubai (AED)" },
    { href: "/web-developer-kerala", label: "Web Developer in Kerala" },
  ],
  schema: buildDubaiPageSchema({
    url: PAGE_URL,
    breadcrumbName: "Freelance Web Developer in Dubai",
    serviceName: "Sayyan – Freelance Web Developer in Dubai",
    serviceDescription:
      "Freelance web developer in Dubai building custom React, Next.js websites, e-commerce storefronts, and full-stack software for Dubai businesses.",
    faqs,
  }),
};

export default function WebDeveloperDubaiPage() {
  return <DubaiPageLayout content={content} />;
}
