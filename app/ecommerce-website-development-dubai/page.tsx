import type { Metadata } from "next";
import DubaiPageLayout, { type DubaiPageContent } from "@/components/commonui/DubaiPageLayout";
import { buildDubaiPageSchema } from "@/lib/dubaiSchema";

const PAGE_URL = "https://getsayyan.com/ecommerce-website-development-dubai";

export const metadata: Metadata = {
  title: {
    absolute: "E-Commerce Website Development in Dubai | Custom Next.js Stores | Sayyan",
  },
  description:
    "Custom e-commerce website development in Dubai with AED payments, Tabby/Stripe, WhatsApp checkout & fast Next.js storefronts. UAE WhatsApp: +971 58 810 3378.",
  keywords: [
    "ecommerce website development Dubai",
    "ecommerce developer Dubai",
    "online store development Dubai",
    "Next.js ecommerce Dubai",
    "custom ecommerce website UAE",
    "ecommerce web developer Dubai",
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
    title: "E-Commerce Website Development in Dubai | Sayyan",
    description:
      "High-converting custom e-commerce storefronts in Dubai with AED payments, fast WebP galleries & WhatsApp checkout. +971 58 810 3378.",
    url: PAGE_URL,
    siteName: "Sayyan – E-Commerce Development Dubai",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "E-Commerce Website Development in Dubai | Sayyan",
    description:
      "Fast Next.js e-commerce websites for Dubai retail & D2C brands. UAE: +971 58 810 3378.",
  },
};

const faqs = [
  {
    q: "Which UAE payment gateways can you integrate into my Dubai online store?",
    a: "I integrate Stripe UAE, Telr, Network International, PayTabs, Checkout.com, Apple Pay, Cash on Delivery (COD), and Buy-Now-Pay-Later providers like Tabby and Tamara, as well as instant WhatsApp order checkout.",
  },
  {
    q: "Why build an e-commerce store on Next.js instead of a bloated template?",
    a: "Every 1 second of mobile delay drops e-commerce conversion significantly. Custom Next.js storefronts preload product pages, serve compressed WebP images, avoid heavy plugin conflicts, and give you total UI freedom—just like the luxury SWA Diamonds storefront I delivered.",
  },
  {
    q: "Can my team manage products, AED pricing, and orders easily?",
    a: "Yes. Every store includes a clean admin dashboard or headless CMS where you can update SKUs, stock counts, promo codes, UAE VAT rates (5%), and delivery statuses effortlessly.",
  },
  {
    q: "How much does an e-commerce website cost in Dubai?",
    a: "WhatsApp-assisted catalog storefronts start around AED 3,800, full AED payment-enabled Next.js stores range from AED 5,500–8,500, and custom multi-vendor or ERP-synced marketplaces start from AED 11,000+.",
  },
];

const content: DubaiPageContent = {
  breadcrumb: "E-Commerce Website Development Dubai",
  h1Prefix: "E-COMMERCE WEBSITE DEVELOPMENT IN",
  h1Highlight: "DUBAI, UAE",
  introParagraphs: [
    "Dubai shoppers browse on flagship smartphones and expect luxury-grade visual presentation combined with instant checkout. Whether you sell fine jewelry, specialty perfumes, electronics, fashion, or organic goods across the UAE, slow page transitions and clunky carts cost you sales every single hour. As a specialist in e-commerce website development in Dubai, I engineer fast, conversion-focused Next.js and React storefronts.",
    "Having built production retail systems including the SWA Diamonds luxury jewelry storefront and the Chocolate POS inventory engine, I understand both sides of commerce: captivating product merchandising on the front end and rock-solid stock, order, and VAT logic on the back end.",
    "Connect on UAE WhatsApp (+971 58 810 3378) or India (+91 80862 32426) to launch or upgrade your Dubai online store with fixed AED milestone pricing.",
  ],
  whyHeading: "What Sets My Dubai E-Commerce Builds Apart",
  whyPoints: [
    "Sub-second category filtering and WebP product galleries optimized for mobile shoppers",
    "Seamless UAE payment integrations: Stripe UAE, Telr, PayTabs, Apple Pay, Tabby & COD",
    "5% UAE VAT calculation, automated invoice PDFs, and Emirates delivery zone rules",
    "Direct WhatsApp order fallback—never lose a hesitant Dubai buyer who prefers chatting",
    "Product schema markup (Product, Offer, AggregateRating) built for Google Shopping & organic clicks",
    "Zero monthly percentage commission fees—you own your store codebase completely",
  ],
  servicesHeading: "E-Commerce Solutions Engineered for UAE Retail",
  services: [
    {
      title: "Luxury & D2C Brand Storefronts",
      desc: "Bespoke editorial layouts, zoomable product lookbooks, and smooth micro-interactions tailored for jewelry, fashion, and lifestyle brands in Dubai.",
    },
    {
      title: "Multi-Emirate Delivery & COD Workflows",
      desc: "Smart checkout forms handling Dubai, Abu Dhabi, and Sharjah delivery fees, WhatsApp address pins, and SMS/WhatsApp order confirmations.",
    },
    {
      title: "POS & Live Inventory Sync",
      desc: "Synchronize your physical Dubai or Kerala retail shop stock with your website automatically using custom Node.js + MongoDB/PostgreSQL APIs.",
    },
    {
      title: "B2B Wholesale & Dealer Portals",
      desc: "Tiered AED bulk pricing, minimum order rules, credit limits, and repeat-order dashboards for UAE distributors.",
    },
  ],
  deepDiveHeading: "Engineered for Mobile Conversion & Google.ae Organic Traffic",
  deepDiveParagraphs: [
    "Paid Meta and Google Ads in Dubai are expensive—high CPCs mean your landing pages must convert efficiently. Server-rendered Next.js product pages ensure Google crawls every SKU, category, and specification cleanly while shoppers experience instant page switches without loading spinners.",
    "Paired with clean analytics tracking (GA4 e-commerce events, Meta Conversion API readiness), your Dubai marketing spend works harder from day one.",
  ],
  processHeading: "How We Launch Your Dubai Store",
  processSteps: [
    {
      step: "01 / Catalog",
      title: "SKU & Payment Planning",
      desc: "Define product variants, Emirate shipping rates, and preferred UAE payment gateways.",
    },
    {
      step: "02 / Store UX",
      title: "Mobile Cart Prototyping",
      desc: "Design clean product cards, quick-add drawers, and friction-free 2-step checkout screens.",
    },
    {
      step: "03 / Build",
      title: "Next.js & Gateway Hooks",
      desc: "Develop storefront, admin portal, sandbox payment tests, and WhatsApp order notifications.",
    },
    {
      step: "04 / Go Live",
      title: "Speed & SEO Audit",
      desc: "Test live AED transactions, submit product sitemap, and train your staff on order fulfillment.",
    },
  ],
  pricingHeading: "Dubai E-Commerce Development Packages (AED)",
  pricingNote: "Fixed-fee store builds with full ownership—no revenue-sharing fees.",
  pricingTiers: [
    {
      name: "WhatsApp Storefront",
      price: "AED 3,800",
      timeline: "2–3 Weeks",
      features: [
        "Custom Next.js product catalog",
        "Category, price & variant filters",
        "Instant WhatsApp cart & order summary",
        "Admin spreadsheet / CMS product upload",
      ],
    },
    {
      name: "Full AED Online Store",
      price: "AED 6,200",
      timeline: "3–5 Weeks",
      features: [
        "Stripe UAE / Telr / Tabby + COD",
        "Customer accounts & order tracking",
        "5% UAE VAT receipts & coupon codes",
        "Product schema & GA4 e-commerce tags",
      ],
    },
    {
      name: "Custom Marketplace / ERP Sync",
      price: "AED 11,500+",
      timeline: "6–8 Weeks",
      features: [
        "Multi-vendor or POS inventory sync",
        "Arabic + English bilingual catalog",
        "Courier API (Aramex / Quiqup) hooks",
        "Dedicated post-launch SLA support",
      ],
    },
  ],
  faqHeading: "Dubai E-Commerce Development FAQs",
  faqs,
  ctaPrimaryLabel: "Launch Your Dubai Online Store",
  relatedLinks: [
    { href: "/web-developer-dubai", label: "Web Developer in Dubai" },
    { href: "/react-nextjs-developer-dubai", label: "React & Next.js Developer Dubai" },
    { href: "/website-development-cost-dubai", label: "Website Cost in Dubai (AED)" },
    { href: "/mobile-app-developer-dubai", label: "Mobile App Developer Dubai" },
    { href: "/case-studies/swa-diamonds", label: "SWA Diamonds Storefront Case Study" },
    { href: "/case-studies/chocolate-pos-dashboard", label: "Chocolate POS Case Study" },
    { href: "/services/ecommerce-development", label: "E-Commerce Service Overview" },
    { href: "/web-developer-uae", label: "Web Developer in UAE" },
  ],
  schema: buildDubaiPageSchema({
    url: PAGE_URL,
    breadcrumbName: "E-Commerce Website Development Dubai",
    serviceName: "Sayyan – E-Commerce Website Development in Dubai",
    serviceDescription:
      "Custom Next.js and React e-commerce website development in Dubai with AED payment gateways, UAE VAT invoicing, and WhatsApp checkout.",
    faqs,
  }),
};

export default function EcommerceDubaiPage() {
  return <DubaiPageLayout content={content} />;
}
