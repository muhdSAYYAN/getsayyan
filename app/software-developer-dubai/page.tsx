import type { Metadata } from "next";
import DubaiPageLayout, { type DubaiPageContent } from "@/components/commonui/DubaiPageLayout";
import { buildDubaiPageSchema } from "@/lib/dubaiSchema";

const PAGE_URL = "https://getsayyan.com/software-developer-dubai";

export const metadata: Metadata = {
  title: {
    absolute: "Freelance Software Developer in Dubai | Custom SaaS, ERP & POS | Sayyan",
  },
  description:
    "Hire a freelance software developer in Dubai for custom SaaS, ERP, POS, clinical EMR & warehouse systems in React, Next.js & Node.js. UAE: +971 58 810 3378.",
  keywords: [
    "software developer in Dubai",
    "freelance software developer Dubai",
    "custom software development Dubai",
    "SaaS developer Dubai",
    "software engineer Dubai",
    "POS software developer Dubai",
    "warehouse management software Dubai",
    "ERP developer UAE",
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
    title: "Freelance Software Developer in Dubai | Custom Business Systems | Sayyan",
    description:
      "Bespoke web software, SaaS dashboards, POS, and EMR systems engineered for Dubai enterprises and startups. UAE WhatsApp: +971 58 810 3378.",
    url: PAGE_URL,
    siteName: "Sayyan – Software Developer in Dubai",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Freelance Software Developer in Dubai | Sayyan",
    description:
      "Custom SaaS, POS, warehouse & clinic software built with React, Node.js & PostgreSQL for Dubai businesses. +971 58 810 3378.",
  },
};

const faqs = [
  {
    q: "What custom business software do you build for Dubai companies?",
    a: "I engineer tailored web-based software including retail POS & inventory dashboards, multi-branch clinic EMR & booking portals, warehouse dispatch trackers, B2B vendor portals, and SaaS platforms using React, Next.js, Node.js, PostgreSQL, and MongoDB.",
  },
  {
    q: "Why build custom software instead of paying ongoing per-user SaaS subscriptions in Dubai?",
    a: "Off-the-shelf tools often force Dubai businesses into rigid workflows and rising per-seat AED fees. Custom software matches your exact invoicing, UAE VAT (5%), multi-branch permissions, and WhatsApp reporting—with zero per-user licensing fees.",
  },
  {
    q: "Can you integrate custom software with Zoho, Tally, WhatsApp, or UAE payment gateways?",
    a: "Yes. I build clean REST API connectors and webhooks linking your custom dashboard to Stripe UAE, Telr, WhatsApp Business notifications, courier APIs, and accounting exports.",
  },
  {
    q: "How much does custom software development cost in Dubai?",
    a: "Focused internal portals or POS modules start from AED 6,500, while comprehensive multi-role SaaS, warehouse, or clinic EMR systems range from AED 9,500 to AED 18,000+ on fixed milestone billing.",
  },
];

const content: DubaiPageContent = {
  breadcrumb: "Software Developer in Dubai",
  h1Prefix: "FREELANCE SOFTWARE DEVELOPER IN",
  h1Highlight: "DUBAI, UAE",
  introParagraphs: [
    "Growing businesses in Dubai quickly outgrow disconnected spreadsheets, rigid legacy software, and expensive multi-tool SaaS subscriptions. As a freelance software developer serving Dubai, I architect and ship custom web-based business software, internal operations dashboards, and SaaS products tailored precisely to your team's workflow.",
    "With production systems already deployed across clinical Electronic Medical Records (Abate AS), high-volume retail POS & inventory (Chocolate POS), and GCC engineering management (QINT Group KSA), you work directly with a senior full-stack engineer proficient in TypeScript, React, Next.js, Node.js, Express, PostgreSQL, and MongoDB.",
    "Reach out directly on UAE WhatsApp (+971 58 810 3378) or India (+91 80862 32426) for an architectural scoping session in Dubai time (GST).",
  ],
  whyHeading: "Why Dubai Founders & Operations Teams Choose Custom Engineering",
  whyPoints: [
    "100% tailored workflows matching your Dubai business rules, UAE 5% VAT, and multi-branch approvals",
    "Zero recurring per-seat SaaS fees—you own the complete source code and database",
    "Role-based access control (RBAC) for admins, branch managers, cashiers, doctors, and auditors",
    "Clean PostgreSQL & MongoDB schemas optimized for fast reporting and high daily transaction volume",
    "Seamless API integrations with WhatsApp alerts, PDF invoice generators, and UAE payment gateways",
    "Weekly live staging builds and direct 1-on-1 developer access without agency bottlenecks",
  ],
  servicesHeading: "Custom Software Solutions Engineered for Dubai",
  services: [
    {
      title: "SaaS MVPs & Multi-Tenant Platforms",
      desc: "Subscription billing, tenant isolation, analytics dashboards, and user onboarding engineered with Next.js, TypeScript, and PostgreSQL.",
    },
    {
      title: "Retail POS & Multi-Branch Inventory",
      desc: "Sub-15-second billing interfaces, live stock deduction across branches, shift reconciliation, and daily revenue charts.",
    },
    {
      title: "Clinic EMR & Appointment Platforms",
      desc: "Patient charting, doctor scheduling, digital prescriptions, and branch queues modeled on production healthcare deployments.",
    },
    {
      title: "Warehouse, Logistics & Operations Portals",
      desc: "Barcode/QR dispatch workflows, supplier purchase orders, delivery tracking, and automated WhatsApp status notifications.",
    },
  ],
  deepDiveHeading: "Replacing Manual Spreadsheets With Reliable Production Software",
  deepDiveParagraphs: [
    "Manual Excel sheets and fragmented WhatsApp approvals quietly cost Dubai companies hours of staff time and expensive stock errors every week. By consolidating billing, stock movement, customer records, and management analytics into one browser-accessible cloud portal, your team operates faster from any laptop, tablet, or phone.",
    "Every system I build follows SOLID modular engineering, strict TypeScript validation, and automated database backups—ensuring smooth performance as your transaction volume scales.",
  ],
  processHeading: "4-Phase Software Delivery Methodology",
  processSteps: [
    {
      step: "01 / Workflow",
      title: "Operations & Data Audit",
      desc: "Map every user role, bottleneck, and report your Dubai team needs on a discovery call.",
    },
    {
      step: "02 / Schema",
      title: "Architecture & Milestone Quote",
      desc: "Lock database schema, API contracts, UI wireframes, and fixed AED milestone pricing.",
    },
    {
      step: "03 / Build",
      title: "Iterative Module Releases",
      desc: "Test authentication, dashboards, and live workflows week-by-week on a private staging server.",
    },
    {
      step: "04 / Deploy",
      title: "Training, Launch & SLA",
      desc: "Migrate existing data, train your Dubai staff, launch on your cloud/VPS, and provide ongoing SLA support.",
    },
  ],
  pricingHeading: "Dubai Custom Software Packages (AED)",
  pricingNote: "Fixed milestone pricing—full source code and database ownership included.",
  pricingTiers: [
    {
      name: "Operations / Portal MVP",
      price: "AED 6,500",
      timeline: "3–4 Weeks",
      features: [
        "Custom React / Next.js dashboard",
        "Role-based auth & REST API",
        "PostgreSQL or MongoDB database",
        "CSV / PDF reporting exports",
      ],
    },
    {
      name: "POS / Warehouse / EMR",
      price: "AED 9,800",
      timeline: "5–7 Weeks",
      features: [
        "Multi-branch real-time inventory/records",
        "5% UAE VAT billing & invoice PDFs",
        "WhatsApp / email automated alerts",
        "Staff permissions & audit logs",
      ],
    },
    {
      name: "Enterprise SaaS System",
      price: "AED 16,000+",
      timeline: "7–10 Weeks",
      features: [
        "Multi-tenant SaaS + Stripe UAE billing",
        "ERP / courier / payment API integrations",
        "Companion mobile app option",
        "Dedicated post-launch engineering SLA",
      ],
    },
  ],
  faqHeading: "Dubai Software Development FAQs",
  faqs,
  ctaPrimaryLabel: "Scope Your Dubai Software Project",
  relatedLinks: [
    { href: "/web-developer-dubai", label: "Web Developer in Dubai" },
    { href: "/mobile-app-developer-dubai", label: "Mobile App Developer Dubai" },
    { href: "/react-nextjs-developer-dubai", label: "React & Next.js Developer Dubai" },
    { href: "/website-development-cost-dubai", label: "Dubai Pricing (AED)" },
    { href: "/case-studies/abate-emr-platform", label: "Abate AS EMR Case Study" },
    { href: "/case-studies/chocolate-pos-dashboard", label: "Chocolate POS Case Study" },
    { href: "/software-developer-kerala", label: "Software Developer in Kerala" },
    { href: "/web-developer-uae", label: "Web Developer in UAE" },
  ],
  schema: buildDubaiPageSchema({
    url: PAGE_URL,
    breadcrumbName: "Software Developer in Dubai",
    serviceName: "Sayyan – Freelance Software Developer in Dubai",
    serviceDescription:
      "Freelance software developer in Dubai building custom SaaS, retail POS, warehouse management, and clinical EMR platforms with React, Next.js, Node.js, and PostgreSQL.",
    faqs,
  }),
};

export default function SoftwareDeveloperDubaiPage() {
  return <DubaiPageLayout content={content} />;
}
