import type { Metadata } from "next";
import DubaiPageLayout, { type DubaiPageContent } from "@/components/commonui/DubaiPageLayout";
import { buildDubaiPageSchema } from "@/lib/dubaiSchema";

const PAGE_URL = "https://getsayyan.com/react-nextjs-developer-dubai";

export const metadata: Metadata = {
  title: {
    absolute: "React & Next.js Developer in Dubai | Freelance Frontend Expert | Sayyan",
  },
  description:
    "Hire a freelance React & Next.js developer in Dubai for TypeScript web apps, SSR SEO sites, SaaS dashboards & Figma-to-code UI. UAE WhatsApp: +971 58 810 3378.",
  keywords: [
    "React developer Dubai",
    "Next.js developer Dubai",
    "freelance React developer Dubai",
    "React Next.js developer UAE",
    "TypeScript developer Dubai",
    "frontend developer Dubai",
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
    title: "React & Next.js Developer in Dubai | Sayyan",
    description:
      "Senior freelance React, Next.js & TypeScript developer serving Dubai startups, agencies, and SaaS teams. +971 58 810 3378.",
    url: PAGE_URL,
    siteName: "Sayyan – React & Next.js Developer Dubai",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "React & Next.js Developer in Dubai | Sayyan",
    description:
      "Freelance React, Next.js & TypeScript engineering for Dubai startups and enterprises. +971 58 810 3378.",
  },
};

const faqs = [
  {
    q: "Why choose Next.js and React for a Dubai business or SaaS product?",
    a: "Next.js combines instant client-side navigation with server-side rendering (SSR) and static pre-rendering—delivering near-instant Largest Contentful Paint (under 2.5s), clean Google crawlability, and seamless API routes in one TypeScript codebase.",
  },
  {
    q: "Can you convert our Dubai agency's Figma designs into pixel-perfect React code?",
    a: "Yes. Over 3+ years of production work, I have consistently maintained under 2% deviation from Figma specifications while engineering reusable Tailwind CSS & TypeScript component libraries that cut build times by 30%.",
  },
  {
    q: "Are you available for freelance sprint contracts with Dubai tech startups?",
    a: "Yes. I work directly with Dubai founders, CTOs, and product owners on both fixed-scope builds and sprint-based frontend/full-stack retainers, communicating daily on Slack, GitHub, and UAE WhatsApp (+971 58 810 3378).",
  },
  {
    q: "Do you handle Core Web Vitals and React performance optimization?",
    a: "Yes. I routinely eliminate render bottlenecks using React memoization, route-level code splitting, WebP asset compression, and Next.js App Router caching so apps stay fast even on older mobile devices.",
  },
];

const content: DubaiPageContent = {
  breadcrumb: "React & Next.js Developer Dubai",
  h1Prefix: "FREELANCE REACT & NEXT.JS DEVELOPER IN",
  h1Highlight: "DUBAI, UAE",
  introParagraphs: [
    "Dubai tech startups, product teams, and digital agencies rarely fail because of lack of ideas—they stall when frontend codebases become slow, bug-ridden, and impossible to maintain. As a freelance React and Next.js developer serving Dubai, I bring 3+ years of front-end-focused full-stack engineering to turn Figma prototypes and complex product specs into fast, scalable production applications.",
    "My engineering toolkit centers on React, Next.js App Router, TypeScript, Tailwind CSS, Redux Toolkit, and Node.js REST API integration. From engineering high-speed analytics dashboards like Velota and clinical EMR portals like Abate AS to building reusable component systems that reduced UI bugs by 40%, every line is written with long-term maintainability in mind.",
    "Message or call on UAE WhatsApp (+971 58 810 3378) or India (+91 80862 32426) for fixed-fee builds or dedicated React sprint capacity.",
  ],
  whyHeading: "Senior React & Next.js Engineering Discipline",
  whyPoints: [
    "Strict TypeScript typing, SOLID modular architecture, and reusable UI component libraries",
    "Under 2% visual deviation from Figma specs with GSAP / CSS micro-animations",
    "Next.js App Router SSR & static optimization targeting sub-2.5s LCP & 95+ SEO scores",
    "Clean REST API & state management integration (Redux Toolkit, Context API, React Query patterns)",
    "Cross-browser QA and WCAG accessibility compliance built into every pull request",
    "Seamless Git workflow—PR reviews, staging previews, and zero-friction team handoffs",
  ],
  servicesHeading: "Specialized React & Next.js Capabilities in Dubai",
  services: [
    {
      title: "Figma-to-Next.js Production Builds",
      desc: "Pixel-accurate translation of complex SaaS, fintech, or luxury brand Figma systems into responsive, accessible React & Tailwind components.",
    },
    {
      title: "SaaS Dashboards & Data Portals",
      desc: "Multi-role admin interfaces, live metrics charts, table filtering, and optimistic UI updates designed for daily enterprise teams.",
    },
    {
      title: "Marketing Sites Migrated from WordPress",
      desc: "Replacing sluggish WordPress or Webflow sites in Dubai with ultra-fast Next.js sites that rank higher and eliminate plugin vulnerabilities.",
    },
    {
      title: "Legacy React Refactoring & Speed Audits",
      desc: "Cleaning up technical debt, fixing hydration errors, implementing code splitting, and cutting bundle sizes on existing React apps.",
    },
  ],
  deepDiveHeading: "Clean Code That Accelerates Your Dubai Product Roadmap",
  deepDiveParagraphs: [
    "Cutting corners with messy components costs twice as much six months later when every new feature breaks an existing screen. My component engineering approach emphasizes predictable state boundaries, standardized API error handling, and clean styling tokens—so your team can ship faster without regressions.",
    "Whether you need an entire Next.js web application built from scratch or an extra senior React engineer to hit a Dubai investor demo deadline, you get direct accountability and fast communication in GST.",
  ],
  processHeading: "How React & Next.js Sprints Are Run",
  processSteps: [
    {
      step: "01 / Audit",
      title: "Figma & API Review",
      desc: "Inspect your Figma designs, backend endpoints, and SEO/performance goals.",
    },
    {
      step: "02 / Tokens",
      title: "Component Foundation",
      desc: "Establish TypeScript interfaces, theme tokens, and reusable UI primitives.",
    },
    {
      step: "03 / Sprints",
      title: "PRs & Staging Previews",
      desc: "Ship features in clean Git branches with live Vercel/staging URLs for instant testing.",
    },
    {
      step: "04 / Polish",
      title: "Lighthouse & QA Pass",
      desc: "Optimize bundle weights, mobile responsiveness, and structured SEO metadata before release.",
    },
  ],
  pricingHeading: "React & Next.js Engagement Options (AED)",
  pricingNote: "Choose fixed-scope project milestones or weekly/monthly engineering sprints.",
  pricingTiers: [
    {
      name: "Figma to Next.js Site",
      price: "AED 2,500",
      timeline: "1–2 Weeks",
      features: [
        "Pixel-accurate Figma conversion",
        "TypeScript + Tailwind CSS",
        "Next.js SEO & Core Web Vitals tuning",
        "Clean Git repository handover",
      ],
    },
    {
      name: "React SaaS / Web App MVP",
      price: "AED 6,500",
      timeline: "3–5 Weeks",
      features: [
        "Custom dashboard & auth flows",
        "REST API & state management",
        "Reusable component library",
        "Staging & production CI/CD setup",
      ],
    },
    {
      name: "Dedicated Sprint Retainer",
      price: "AED 4,000 / sprint",
      timeline: "2-Week Sprints",
      features: [
        "Direct Slack / GitHub / WhatsApp sync",
        "GST time-zone standups",
        "Feature delivery & bug resolution",
        "Performance & accessibility audits",
      ],
    },
  ],
  faqHeading: "React & Next.js Dubai FAQs",
  faqs,
  ctaPrimaryLabel: "Hire a React & Next.js Developer in Dubai",
  relatedLinks: [
    { href: "/web-developer-dubai", label: "Web Developer in Dubai" },
    { href: "/ecommerce-website-development-dubai", label: "E-Commerce Website Dubai" },
    { href: "/mobile-app-developer-dubai", label: "Mobile App Developer Dubai" },
    { href: "/website-development-cost-dubai", label: "Website Cost in Dubai (AED)" },
    { href: "/case-studies/velota", label: "Velota Analytics Case Study" },
    { href: "/case-studies/qint-group", label: "QINT Group Next.js Case Study" },
    { href: "/web-developer-abu-dhabi", label: "Web Developer in Abu Dhabi" },
    { href: "/web-developer-uae", label: "Web Developer in UAE" },
  ],
  schema: buildDubaiPageSchema({
    url: PAGE_URL,
    breadcrumbName: "React & Next.js Developer Dubai",
    serviceName: "Sayyan – React & Next.js Developer in Dubai",
    serviceDescription:
      "Senior freelance React, Next.js, and TypeScript developer in Dubai building SaaS dashboards, Figma-to-code apps, and SEO-optimized websites.",
    faqs,
  }),
};

export default function ReactNextjsDubaiPage() {
  return <DubaiPageLayout content={content} />;
}
