import type { Metadata } from "next";
import DubaiPageLayout, { type DubaiPageContent } from "@/components/commonui/DubaiPageLayout";
import { buildDubaiPageSchema } from "@/lib/dubaiSchema";

const PAGE_URL = "https://getsayyan.com/web-developer-uae";

export const metadata: Metadata = {
  title: {
    absolute: "Web Developer in UAE | Freelance Full-Stack & Next.js Engineer | Sayyan",
  },
  description:
    "Hire a freelance web developer in UAE serving Dubai, Abu Dhabi, Sharjah, Ajman & RAK. Custom React, Next.js & MERN applications. UAE: +971 58 810 3378.",
  keywords: [
    "web developer in UAE",
    "freelance web developer UAE",
    "software developer UAE",
    "React developer UAE",
    "Next.js developer UAE",
    "full stack developer UAE",
    "hire web developer UAE",
    "web development UAE",
    "custom software UAE",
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
    title: "Web Developer in UAE | Freelance Full-Stack Engineer | Sayyan",
    description:
      "Full-stack web and software development across Dubai, Abu Dhabi, Sharjah & all UAE Emirates. Direct WhatsApp UAE: +971 58 810 3378.",
    url: PAGE_URL,
    siteName: "Sayyan – Web Developer in UAE",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Web Developer in UAE | Sayyan",
    description:
      "Hire a freelance full-stack web developer across Dubai, Abu Dhabi, Sharjah & all UAE. +971 58 810 3378.",
  },
};

const faqs = [
  {
    q: "Which Emirates do you cover across the UAE?",
    a: "I support businesses across all seven Emirates—Dubai, Abu Dhabi, Sharjah, Ajman, Ras Al Khaimah, Fujairah, and Umm Al Quwain—with fast online collaboration on UAE WhatsApp (+971 58 810 3378) and scheduled video calls in GST.",
  },
  {
    q: "Do you handle both frontend UI and backend database engineering?",
    a: "Yes. As a full-stack MERN and Next.js engineer, I build everything end-to-end: responsive React/TypeScript interfaces, Node.js/Express REST APIs, PostgreSQL or MongoDB schemas, authentication, and cloud hosting.",
  },
  {
    q: "What makes your UAE freelance pricing more cost-effective than local agencies?",
    a: "Operating as an independent senior engineer backed by my Kerala studio allows me to deliver Dubai-grade React and Next.js engineering without heavy office lease or sales-team markups, saving UAE businesses 40–60% on build costs.",
  },
  {
    q: "Can you maintain or upgrade an existing UAE company website?",
    a: "Yes. I regularly audit, speed-optimize, and migrate slow WordPress or outdated React sites in the UAE to modern Next.js architectures, improving Google rankings and mobile conversion rates.",
  },
];

const content: DubaiPageContent = {
  breadcrumb: "Web Developer in UAE",
  h1Prefix: "FULL-STACK WEB DEVELOPER IN",
  h1Highlight: "UNITED ARAB EMIRATES",
  introParagraphs: [
    "Businesses operating across the United Arab Emirates need digital products that perform reliably under high mobile traffic, support multi-currency or bilingual workflows, and convert visitors across desktop and smartphones. As a freelance web developer in UAE, I design and engineer custom web applications, corporate portals, and software systems for organizations across Dubai, Abu Dhabi, Sharjah, Ajman, and Ras Al Khaimah.",
    "Instead of handing your brand off to junior agency contractors, you collaborate directly with a seasoned React, Next.js, TypeScript, and Node.js specialist with over three years of production shipping experience across clinical EMR platforms, retail POS dashboards, and GCC engineering portals.",
    "Reach me immediately on UAE WhatsApp or phone at +971 58 810 3378 (or my India studio line at +91 80862 32426) for an honest architectural review and fixed AED proposal.",
  ],
  whyHeading: "Engineering Standards Built for UAE Enterprises & Growing Brands",
  whyPoints: [
    "Emirates-wide coverage serving Dubai, Abu Dhabi, Sharjah, Ajman, RAK, Fujairah & UAQ",
    "Direct GST time-zone overlap for daily WhatsApp updates and Google Meet sprint demos",
    "End-to-end MERN & PostgreSQL stack ownership from database schema to CDN edge deployment",
    "Built-in UAE compliance readiness: UAE Pass-compatible OAuth flows, VAT invoicing, and privacy best practices",
    "Strict performance budgets targeting 95+ Lighthouse scores and under 2.5s Largest Contentful Paint",
    "Full code ownership via GitHub with clean documentation for your internal IT or marketing team",
  ],
  servicesHeading: "Complete UAE Software & Web Engineering Capabilities",
  services: [
    {
      title: "Multi-Branch Corporate Portals",
      desc: "Unified digital headquarters for UAE holding groups, trading companies, and service providers spanning Abu Dhabi, Dubai, and the Northern Emirates.",
    },
    {
      title: "Warehouse, ERP & POS Systems",
      desc: "Real-time inventory dashboards, multi-register retail billing systems, and stock transfer portals engineered with Node.js, Express, and PostgreSQL.",
    },
    {
      title: "Healthcare & Booking Applications",
      desc: "Patient scheduling, doctor availability calendars, and Electronic Medical Record portals modeled on production clinical software experience.",
    },
    {
      title: "API Integrations & Automation",
      desc: "Connecting CRM platforms, WhatsApp Business notifications, payment gateways, and logistics trackers into seamless automated workflows.",
    },
  ],
  deepDiveHeading: "Serving Every Emirate Without Compromise",
  deepDiveParagraphs: [
    "Every Emirate has a distinct commercial rhythm—from enterprise procurement and energy contractors in Abu Dhabi to fast-scaling SaaS startups in Dubai and manufacturing or education hubs in Sharjah and Ajman. A generic template rarely matches the operational nuances of UAE businesses.",
    "By pairing component-driven React interfaces with rock-solid backend APIs, I help UAE founders eliminate spreadsheet bottlenecks, replace clunky legacy software, and launch search-engine-ready web platforms that attract organic traffic across Google.ae.",
  ],
  processHeading: "How UAE Projects Move From Idea to Production",
  processSteps: [
    {
      step: "01 / Scope Audit",
      title: "Requirements Mapping",
      desc: "We define user roles, Emirates target markets, payment/CRM integrations, and exact KPIs on a discovery call.",
    },
    {
      step: "02 / Blueprint",
      title: "System Design & Quote",
      desc: "Database schema, component architecture, and a locked AED milestone schedule are approved before development begins.",
    },
    {
      step: "03 / Sprint Build",
      title: "Iterative Engineering",
      desc: "Clean TypeScript modules are deployed to a live preview environment every week so your team can test early.",
    },
    {
      step: "04 / Scale",
      title: "Launch & Care Plan",
      desc: "Zero-downtime DNS cutover, Google Search Console indexing, and optional monthly SLA maintenance.",
    },
  ],
  pricingHeading: "UAE Freelance Development Investment (AED)",
  pricingNote: "Clear milestone billing in AED—pay as each verified stage goes live on staging.",
  pricingTiers: [
    {
      name: "Emirates Starter Site",
      price: "AED 1,800",
      timeline: "1–2 Weeks",
      features: [
        "5 custom responsive Next.js pages",
        "UAE & Google.ae local SEO setup",
        "WhatsApp +971 lead capture integration",
        "SSL, sitemap & speed optimization",
      ],
    },
    {
      name: "UAE Business & Commerce",
      price: "AED 4,800",
      timeline: "3–4 Weeks",
      features: [
        "Dynamic catalog, services or booking flows",
        "AED payment gateway & VAT invoice PDFs",
        "Admin dashboard for content & orders",
        "Multi-emirate SEO landing architecture",
      ],
    },
    {
      name: "Enterprise Web Platform",
      price: "AED 9,000+",
      timeline: "5–8 Weeks",
      features: [
        "Custom React + Node.js + SQL/NoSQL stack",
        "Multi-branch permissions & audit logs",
        "Third-party ERP / WhatsApp API hooks",
        "Long-term SLA support & scaling",
      ],
    },
  ],
  faqHeading: "UAE Web Development Questions Answered",
  faqs,
  ctaPrimaryLabel: "Discuss Your UAE Project Today",
  relatedLinks: [
    { href: "/web-developer-dubai", label: "Web Developer in Dubai" },
    { href: "/web-developer-abu-dhabi", label: "Web Developer in Abu Dhabi" },
    { href: "/web-developer-sharjah", label: "Web Developer in Sharjah" },
    { href: "/ecommerce-website-development-dubai", label: "E-Commerce Website Dubai" },
    { href: "/react-nextjs-developer-dubai", label: "React & Next.js Developer Dubai" },
    { href: "/mobile-app-developer-dubai", label: "Mobile App Developer Dubai" },
    { href: "/website-development-cost-dubai", label: "Website Cost in Dubai (AED)" },
    { href: "/hire-web-developer-gcc", label: "Hire Developer — GCC" },
  ],
  schema: buildDubaiPageSchema({
    url: PAGE_URL,
    breadcrumbName: "Web Developer in UAE",
    serviceName: "Sayyan – Freelance Web Developer in UAE",
    serviceDescription:
      "Full-stack freelance web developer serving Dubai, Abu Dhabi, Sharjah, and all Emirates across the UAE with React, Next.js, and MERN applications.",
    faqs,
  }),
};

export default function WebDeveloperUaePage() {
  return <DubaiPageLayout content={content} />;
}
