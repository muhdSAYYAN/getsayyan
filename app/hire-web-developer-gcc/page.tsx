import type { Metadata } from "next";
import DubaiPageLayout, { type DubaiPageContent } from "@/components/commonui/DubaiPageLayout";
import { buildDubaiPageSchema } from "@/lib/dubaiSchema";

const PAGE_URL = "https://getsayyan.com/hire-web-developer-gcc";

export const metadata: Metadata = {
  title: {
    absolute: "Hire a Freelance Web Developer for GCC | UAE, Saudi, Qatar | Sayyan",
  },
  description:
    "Hire a freelance web developer for GCC businesses in UAE, Dubai, Saudi Arabia, Qatar, Oman & Bahrain. React, Next.js & MERN apps. UAE WhatsApp: +971 58 810 3378.",
  keywords: [
    "hire web developer GCC",
    "GCC web developer",
    "freelance web developer Middle East",
    "remote web developer UAE Saudi",
    "Next.js developer GCC",
    "MERN developer GCC",
    "software developer Riyadh Dubai",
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
    title: "Hire a Freelance Web Developer for the GCC | UAE & KSA | Sayyan",
    description:
      "Remote full-stack web & software engineering for GCC companies in UAE, Saudi Arabia, Qatar, Kuwait, Oman & Bahrain. +971 58 810 3378.",
    url: PAGE_URL,
    siteName: "Sayyan – GCC Freelance Web Developer",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hire a Web Developer for GCC | Sayyan",
    description:
      "React, Next.js & MERN web engineering for UAE, Saudi Arabia, Qatar, Oman & Bahrain.",
  },
};

const faqs = [
  {
    q: "Which GCC countries do you serve remotely?",
    a: "I partner with companies across all six GCC member states—the United Arab Emirates (Dubai, Abu Dhabi, Sharjah), Saudi Arabia (Riyadh, Jeddah, Dammam), Qatar (Doha), Kuwait, Oman (Muscat), and Bahrain (Manama).",
  },
  {
    q: "Do you have real GCC client experience?",
    a: "Yes. For example, I engineered the corporate engineering and handover management platform for QINT Group KSA in Riyadh, Saudi Arabia, using Next.js, TypeScript, and GSAP—delivering precision presentation for MEP testing and commissioning.",
  },
  {
    q: "What currencies and payment terms do you accept for GCC clients?",
    a: "I accept milestone payments in AED, SAR, and USD via international bank transfer or verified invoicing, as well as INR for Indian subsidiaries. Every project starts with a fixed-fee milestone schedule.",
  },
  {
    q: "How do time zones and weekly communication work across the Gulf?",
    a: "My working hours align directly with Gulf Standard Time (GST) and Arabia Standard Time (AST). Reach me immediately on UAE WhatsApp (+971 58 810 3378) or India WhatsApp (+91 80862 32426) for rapid responses.",
  },
];

const content: DubaiPageContent = {
  breadcrumb: "Hire Web Developer GCC",
  h1Prefix: "HIRE A FREELANCE WEB DEVELOPER FOR",
  h1Highlight: "THE GCC REGION",
  introParagraphs: [
    "Businesses across the Gulf Cooperation Council are rapidly digitizing operations—from Riyadh infrastructure contractors and Dubai real estate firms to Doha logistics hubs and Muscat retail brands. Hiring an overpriced agency often locks you into slow timelines and rigid retainers. As an independent full-stack engineer serving the GCC, I deliver custom React, Next.js, and MERN applications directly from architecture to launch.",
    "With direct UAE WhatsApp access (+971 58 810 3378) and a dedicated engineering studio in Kerala, India (+91 80862 32426), you gain Gulf time-zone availability combined with unmatched engineering value.",
    "From QINT Group KSA's engineering web platform in Saudi Arabia to clinical EMR portals and high-speed retail dashboards, my portfolio is built on live production systems—never generic templates.",
  ],
  whyHeading: "Why Gulf Companies Partner With a Dedicated GCC Freelance Engineer",
  whyPoints: [
    "Proven GCC track record including Saudi engineering portals and luxury retail storefronts",
    "Direct GST / AST time-zone alignment for effortless morning and afternoon meetings",
    "Milestone billing in AED, SAR, USD, or INR with zero agency markup",
    "Bilingual Arabic (RTL) and English UI engineering supported natively in Next.js",
    "Security-first backend APIs built on Node.js, Express, PostgreSQL, and MongoDB",
    "Single point of accountability from Figma UI implementation to cloud VPS/Vercel deployment",
  ],
  servicesHeading: "GCC Cross-Border Software & Web Solutions",
  services: [
    {
      title: "Saudi Arabia (Riyadh, Jeddah, Dammam)",
      desc: "B2B engineering portals, Vision 2030 startup MVPs, ZATCA-friendly billing interfaces, and high-speed corporate websites.",
    },
    {
      title: "United Arab Emirates (Dubai, Abu Dhabi, Sharjah)",
      desc: "High-converting service websites, AED e-commerce stores, property portals, and custom SaaS dashboards.",
    },
    {
      title: "Qatar, Kuwait, Oman & Bahrain",
      desc: "Warehouse management systems, clinic appointment portals, restaurant POS dashboards, and custom B2B customer portals.",
    },
    {
      title: "Dedicated React / Next.js Retainers",
      desc: "Need a senior frontend or MERN engineer embedded with your GCC product team? Available for sprint-based retainers.",
    },
  ],
  deepDiveHeading: "Bridging Gulf Business Culture & Engineering Precision",
  deepDiveParagraphs: [
    "Having worked closely with Gulf founders and Malayali entrepreneurs across Dubai and Riyadh, I understand the pace and expectations of GCC markets. Clients expect crisp responsiveness on WhatsApp, reliable deadline adherence, and polished interfaces that command trust among regional decision-makers.",
    "Every GCC project I build is engineered cleanly with modular TypeScript, strict WCAG accessibility, and automated SEO metadata—ensuring your platform ranks organically across Google.ae, Google.com.sa, and regional searches.",
  ],
  processHeading: "How Remote GCC Collaboration Works",
  processSteps: [
    {
      step: "01 / Consultation",
      title: "GCC Discovery Call",
      desc: "Discuss your country targets, bilingual needs, and business goals via WhatsApp (+971 58 810 3378) or Google Meet.",
    },
    {
      step: "02 / Proposal",
      title: "Fixed Scope & Milestones",
      desc: "Receive a structured engineering plan with exact AED / SAR / USD milestones and delivery dates.",
    },
    {
      step: "03 / Execution",
      title: "Transparent Weekly Builds",
      desc: "Review progress on live staging URLs every week with direct feedback loops—no ticket queues.",
    },
    {
      step: "04 / Handover",
      title: "Deployment & Support",
      desc: "Production launch, DNS setup, Search Console verification, and post-launch maintenance.",
    },
  ],
  pricingHeading: "Flexible GCC Engagement Tiers (AED / SAR / USD)",
  pricingNote: "Fixed project milestones or dedicated monthly sprint engineering available across all Gulf countries.",
  pricingTiers: [
    {
      name: "GCC Corporate Presence",
      price: "AED 2,000",
      timeline: "10–14 Days",
      features: [
        "Custom corporate Next.js site",
        "Arabic/English optional toggle",
        "Regional GCC SEO & schema",
        "WhatsApp & CRM lead routing",
      ],
    },
    {
      name: "GCC Commerce & Portals",
      price: "AED 5,000",
      timeline: "3–4 Weeks",
      features: [
        "Multi-currency AED / SAR / USD display",
        "Regional payment gateway hooks",
        "Inventory, order & client portal",
        "95+ mobile Lighthouse speed",
      ],
    },
    {
      name: "Custom B2B / SaaS System",
      price: "AED 9,500+",
      timeline: "5–8 Weeks",
      features: [
        "Full-stack MERN / PostgreSQL build",
        "Multi-tenant GCC branch support",
        "Custom reporting & PDF exports",
        "Priority SLA maintenance",
      ],
    },
  ],
  faqHeading: "GCC Remote Hiring FAQs",
  faqs,
  ctaPrimaryLabel: "Start Your GCC Project",
  relatedLinks: [
    { href: "/web-developer-dubai", label: "Web Developer in Dubai" },
    { href: "/web-developer-uae", label: "Web Developer in UAE" },
    { href: "/web-developer-abu-dhabi", label: "Web Developer in Abu Dhabi" },
    { href: "/web-developer-saudi-arabia", label: "Web Developer in Saudi Arabia" },
    { href: "/ecommerce-website-development-dubai", label: "E-Commerce Website Dubai" },
    { href: "/website-development-cost-dubai", label: "Website Cost in Dubai (AED)" },
    { href: "/case-studies/qint-group", label: "QINT Group KSA Case Study" },
    { href: "/web-developer-kerala", label: "Web Developer in Kerala" },
  ],
  schema: buildDubaiPageSchema({
    url: PAGE_URL,
    breadcrumbName: "Hire Web Developer GCC",
    serviceName: "Sayyan – Freelance Web Developer for GCC",
    serviceDescription:
      "Remote full-stack web developer serving businesses in UAE, Dubai, Saudi Arabia, Qatar, Kuwait, Oman, and Bahrain.",
    faqs,
  }),
};

export default function HireWebDeveloperGccPage() {
  return <DubaiPageLayout content={content} />;
}
