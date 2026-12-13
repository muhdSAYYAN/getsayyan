import type { Metadata } from "next";
import DubaiPageLayout, { type DubaiPageContent } from "@/components/commonui/DubaiPageLayout";
import { buildDubaiPageSchema } from "@/lib/dubaiSchema";

const PAGE_URL = "https://getsayyan.com/website-development-cost-dubai";

export const metadata: Metadata = {
  title: {
    absolute: "Website Development Cost in Dubai (2026 AED Packages) | Sayyan",
  },
  description:
    "Compare website development cost in Dubai in AED. Transparent freelance pricing from AED 1,500 for business websites, e-commerce & Next.js apps. UAE: +971 58 810 3378.",
  keywords: [
    "website development cost Dubai",
    "web design cost in Dubai",
    "website price in Dubai AED",
    "ecommerce website cost Dubai",
    "freelance web developer rates Dubai",
    "how much does a website cost in Dubai",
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
    title: "Website Development Cost in Dubai (AED Packages) | Sayyan",
    description:
      "Transparent AED website packages in Dubai: Business sites from AED 1,500–2,500, E-commerce from AED 4,500, Custom Web Apps from AED 8,500. +971 58 810 3378.",
    url: PAGE_URL,
    siteName: "Sayyan – Website Cost in Dubai",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Website Development Cost in Dubai (AED) | Sayyan",
    description:
      "Transparent AED website development packages for Dubai businesses. UAE: +971 58 810 3378.",
  },
};

const faqs = [
  {
    q: "How much does a basic business website cost in Dubai?",
    a: "With a freelance developer like Sayyan, a clean 5-page responsive business website built in Next.js costs AED 1,500 to AED 2,500—whereas traditional Dubai agencies typically charge AED 6,000 to AED 15,000 for similar scope.",
  },
  {
    q: "What is the cost of an e-commerce website in Dubai?",
    a: "A WhatsApp-enabled product catalog costs around AED 3,800, while a full e-commerce store with Stripe UAE / Telr / Tabby payments, 5% VAT invoicing, and order management starts around AED 5,500–6,500.",
  },
  {
    q: "Are there hidden monthly fees or domain lock-in?",
    a: "Never. Your domain (.ae or .com) and cloud hosting remain registered in your company's name, and you receive full source code ownership. Ongoing maintenance is completely optional.",
  },
  {
    q: "How are payments structured in AED?",
    a: "Projects use clear milestone billing—typically 40% to start, 30% on staging approval, and 30% upon production launch—with zero surprise hourly overages.",
  },
];

const content: DubaiPageContent = {
  breadcrumb: "Website Development Cost in Dubai",
  h1Prefix: "WEBSITE DEVELOPMENT COST IN",
  h1Highlight: "DUBAI (AED PACKAGES)",
  introParagraphs: [
    "If you have requested quotes across Dubai recently, you have probably noticed wild price gaps—from AED 900 template resellers that deliver broken WordPress pages to AED 35,000+ agency proposals packed with account-management overhead. This transparent 2026 guide breaks down realistic website development costs in Dubai in AED and shows exactly what you get when hiring me directly.",
    "Every package below is engineered from scratch using React, Next.js, TypeScript, and modern SEO schema—delivering faster load speeds, stronger Google.ae rankings, and clean ownership without agency bloat.",
    "Send your feature list on UAE WhatsApp (+971 58 810 3378) or India (+91 80862 32426) for an exact, locked fixed-fee AED quote within 24 hours.",
  ],
  whyHeading: "What Actually Determines Website Cost in Dubai?",
  whyPoints: [
    "Page count & bespoke UI animations vs. standard structured business layouts",
    "Single language (English) vs. bilingual English + Arabic (RTL) switching",
    "Lead capture only (forms + WhatsApp) vs. live UAE payment gateways (Telr, Stripe, Tabby)",
    "Static marketing site vs. dynamic admin CMS, booking engine, or ERP/POS integration",
    "Local SEO architecture—JSON-LD schema, location landing pages & Core Web Vitals tuning",
    "Direct freelance execution saves 40–60% over multi-layered Dubai agency retainers",
  ],
  servicesHeading: "Dubai Website Cost Breakdown by Project Type",
  services: [
    {
      title: "Startup & Free Zone Company Site (AED 1,500 – 2,500)",
      desc: "4–6 custom Next.js pages, fast mobile layout, UAE WhatsApp integration, SSL, and Dubai local SEO basics. Ideal for DMCC, IFZA, Shams, and Meydan startups.",
    },
    {
      title: "Growth Corporate & Lead-Gen Platform (AED 3,000 – 5,000)",
      desc: "10+ pages, case studies, service location pages, dynamic CMS blog, analytics tracking, and conversion-focused UI animations.",
    },
    {
      title: "Custom E-Commerce Storefront (AED 4,500 – 8,500)",
      desc: "Custom Next.js online store, AED payments, Tabby/COD support, 5% VAT receipts, inventory dashboard, and mobile speed optimization.",
    },
    {
      title: "SaaS, EMR, POS & Custom Web Apps (AED 8,500+)",
      desc: "Full-stack React + Node.js + PostgreSQL applications with multi-role login, custom reporting, and third-party API workflows.",
    },
  ],
  deepDiveHeading: "Agency Quote vs. Direct Senior Freelancer in Dubai",
  deepDiveParagraphs: [
    "Dubai agencies routinely mark up development by 2x to 3x to cover downtown office rent, sales commissions, and project coordinators—and frequently outsource the actual coding anyway. When you partner directly with me, you speak with the engineer architecting your database, UI, and SEO metadata.",
    "In addition to building your site, I keep ongoing running costs lean: clean Next.js deployments often run on low-cost or zero-tier edge infrastructure while outperforming bloated shared hosting.",
  ],
  processHeading: "Transparent AED Quote & Milestone Workflow",
  processSteps: [
    {
      step: "01 / Estimate",
      title: "15-Min Scope Check",
      desc: "Share your goals via UAE WhatsApp (+971 58 810 3378) or our contact form.",
    },
    {
      step: "02 / Lock Price",
      title: "Fixed AED Proposal",
      desc: "Receive an itemised breakdown with exact AED milestones and delivery dates.",
    },
    {
      step: "03 / Review",
      title: "Staging Sign-Off",
      desc: "Verify every page and feature on a live staging link before paying the final milestone.",
    },
    {
      step: "04 / Own",
      title: "100% Asset Handover",
      desc: "Full Git repository, domain access, and SEO sitemap submitted to Google.",
    },
  ],
  pricingHeading: "Standard AED Packages for Dubai Businesses",
  pricingNote: "All packages include mobile-first responsiveness, clean React/Next.js code, and direct WhatsApp support.",
  pricingTiers: [
    {
      name: "Starter Business",
      price: "AED 1,500",
      timeline: "7–10 Days",
      features: [
        "Up to 5 custom pages",
        "UAE WhatsApp & contact form",
        "Basic Dubai SEO & SSL setup",
        "100% code ownership",
      ],
    },
    {
      name: "Business Pro + CMS",
      price: "AED 3,500",
      timeline: "2–3 Weeks",
      features: [
        "Up to 12 custom pages + blog/CMS",
        "Advanced JSON-LD & Google Maps SEO",
        "Speed tuned (<2.5s LCP)",
        "Optional EN/AR bilingual setup",
      ],
    },
    {
      name: "E-Commerce / Custom App",
      price: "AED 6,000+",
      timeline: "3–6 Weeks",
      features: [
        "Online store or custom React dashboard",
        "UAE payment gateways & VAT invoicing",
        "Admin panel & API integrations",
        "30-day post-launch warranty",
      ],
    },
  ],
  faqHeading: "Dubai Website Pricing FAQs",
  faqs,
  ctaPrimaryLabel: "Get Your Exact AED Quote Today",
  relatedLinks: [
    { href: "/web-developer-dubai", label: "Web Developer in Dubai" },
    { href: "/ecommerce-website-development-dubai", label: "E-Commerce Website Dubai" },
    { href: "/react-nextjs-developer-dubai", label: "React & Next.js Developer Dubai" },
    { href: "/mobile-app-developer-dubai", label: "Mobile App Developer Dubai" },
    { href: "/web-developer-uae", label: "Web Developer in UAE" },
    { href: "/web-developer-abu-dhabi", label: "Web Developer in Abu Dhabi" },
    { href: "/web-developer-sharjah", label: "Web Developer in Sharjah" },
    { href: "/contact", label: "Request Custom Proposal" },
  ],
  schema: buildDubaiPageSchema({
    url: PAGE_URL,
    breadcrumbName: "Website Development Cost in Dubai",
    serviceName: "Sayyan – Website Development Cost & AED Packages in Dubai",
    serviceDescription:
      "Transparent AED pricing guide and fixed-fee packages for business websites, e-commerce stores, and React/Next.js apps in Dubai.",
    faqs,
  }),
};

export default function WebsiteCostDubaiPage() {
  return <DubaiPageLayout content={content} />;
}
