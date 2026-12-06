import type { Metadata } from "next";
import DubaiPageLayout, { type DubaiPageContent } from "@/components/commonui/DubaiPageLayout";
import { buildDubaiPageSchema } from "@/lib/dubaiSchema";

const PAGE_URL = "https://getsayyan.com/web-developer-abu-dhabi";

export const metadata: Metadata = {
  title: {
    absolute: "Freelance Web Developer in Abu Dhabi | React & Next.js | Sayyan",
  },
  description:
    "Hire a freelance web developer in Abu Dhabi for corporate portals, clinics, e-commerce & custom React/Next.js apps. AED pricing. UAE: +971 58 810 3378.",
  keywords: [
    "web developer in Abu Dhabi",
    "freelance web developer Abu Dhabi",
    "software developer Abu Dhabi",
    "website design Abu Dhabi",
    "React developer Abu Dhabi",
    "Next.js developer Abu Dhabi",
    "hire web developer Abu Dhabi",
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
    title: "Freelance Web Developer in Abu Dhabi | Sayyan",
    description:
      "Custom websites, corporate portals, and full-stack software for Abu Dhabi organizations. UAE WhatsApp: +971 58 810 3378.",
    url: PAGE_URL,
    siteName: "Sayyan – Web Developer in Abu Dhabi",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Freelance Web Developer in Abu Dhabi | Sayyan",
    description:
      "React, Next.js & full-stack web engineering for Abu Dhabi businesses. UAE: +971 58 810 3378.",
  },
};

const faqs = [
  {
    q: "Do you build corporate and B2B websites for Abu Dhabi companies?",
    a: "Yes. I build fast, security-hardened Next.js websites and B2B client portals for Abu Dhabi engineering contractors, healthcare clinics, consultancies, and ADGM-registered startups.",
  },
  {
    q: "What is the cost of hiring a web developer in Abu Dhabi?",
    a: "Freelance corporate websites for Abu Dhabi businesses start from AED 2,000, custom service portals and e-commerce platforms range from AED 4,500–7,500, and custom internal software starts from AED 8,500+.",
  },
  {
    q: "Can you integrate Arabic and English switching on an Abu Dhabi website?",
    a: "Yes. Bilingual English and Arabic (RTL) routing is supported natively in Next.js, complete with localized SEO meta tags and clean typography for both languages.",
  },
  {
    q: "How do we collaborate if I am based in Abu Dhabi?",
    a: "We collaborate via UAE WhatsApp (+971 58 810 3378), Google Meet, or Zoom during Abu Dhabi business hours (9:00 AM – 7:00 PM GST), with weekly staging previews.",
  },
];

const content: DubaiPageContent = {
  breadcrumb: "Web Developer in Abu Dhabi",
  h1Prefix: "FREELANCE WEB DEVELOPER IN",
  h1Highlight: "ABU DHABI, UAE",
  introParagraphs: [
    "Organizations in Abu Dhabi—spanning Al Maryah Island (ADGM), Masdar City, Khalifa Industrial Zone (KEZAD), and Corniche corporate offices—require web systems that reflect institutional credibility, pass strict performance benchmarks, and protect user data. As a freelance web developer serving Abu Dhabi, I engineer custom React, Next.js, and Node.js web applications built for long-term reliability.",
    "Unlike bloated agency templates that slow down on mobile networks or break during plugin updates, every site I deliver is custom-coded with TypeScript, modular components, and clean REST APIs. Whether you run an engineering consultancy, a medical center, or a high-growth venture, your web presence is built to rank across Abu Dhabi searches and convert decision-makers.",
    "Reach out directly on UAE WhatsApp or call +971 58 810 3378 (with secondary India studio support on +91 80862 32426) to discuss your Abu Dhabi project scope.",
  ],
  whyHeading: "Why Abu Dhabi Businesses Work Directly With Me",
  whyPoints: [
    "Institutional-grade code quality built with React, Next.js, TypeScript, and PostgreSQL",
    "Experience delivering GCC engineering portals (QINT Group) and clinical EMR platforms (Abate AS)",
    "Seamless GST business-hour communication via UAE WhatsApp (+971 58 810 3378) and Google Meet",
    "Bilingual EN/AR RTL readiness and accessible WCAG-compliant user interfaces",
    "Fixed-fee AED milestone proposals without unpredictable agency retainer fees",
    "Sub-2.5s LCP page performance and clean structured data for Google.ae visibility",
  ],
  servicesHeading: "Web & Software Services for Abu Dhabi",
  services: [
    {
      title: "Enterprise & Contractor Websites",
      desc: "Authoritative Next.js websites showcasing ISO certifications, MEP/energy project portfolios, tender capabilities, and downloadable capability statements.",
    },
    {
      title: "Healthcare & Clinic EMR Portals",
      desc: "Custom patient booking, electronic medical records, and multi-branch clinic scheduling interfaces informed by production healthcare deployments.",
    },
    {
      title: "Logistics & KEZAD Warehouse Systems",
      desc: "Real-time stock tracking dashboards, QR/barcode dispatch tracking, and role-based inventory management built on Node.js and PostgreSQL.",
    },
    {
      title: "ADGM Startup MVPs",
      desc: "Rapidly shipped SaaS dashboards and customer portals designed to impress investors and onboard early UAE users cleanly.",
    },
  ],
  deepDiveHeading: "Precision Engineering for the Capital’s Commercial Sector",
  deepDiveParagraphs: [
    "Procurement teams and corporate clients in Abu Dhabi evaluate vendors online before ever scheduling an introductory meeting. An outdated website with broken mobile spacing or generic stock copy weakens confidence immediately. My development workflow prioritizes structured information architecture, fast edge rendering, and effortless inquiry capture.",
    "From interactive service matrices to automated RFQ forms routed straight to your sales team's email and WhatsApp, every detail is engineered to turn Abu Dhabi search traffic into qualified commercial conversations.",
  ],
  processHeading: "Structured Delivery Process for Abu Dhabi Clients",
  processSteps: [
    {
      step: "01 / Brief",
      title: "Abu Dhabi Scope Call",
      desc: "Review your industry requirements, compliance expectations, and bilingual goals during UAE office hours.",
    },
    {
      step: "02 / Design",
      title: "Architecture & AED Quote",
      desc: "Approve clean UI wireframes, database diagrams, and fixed AED pricing milestones upfront.",
    },
    {
      step: "03 / Build",
      title: "Staged Next.js Delivery",
      desc: "Test live weekly builds on private staging URLs across desktop and mobile devices.",
    },
    {
      step: "04 / Launch",
      title: "Security & SEO Rollout",
      desc: "Final Lighthouse audit, SSL verification, sitemap indexing, and comprehensive source-code handover.",
    },
  ],
  pricingHeading: "Abu Dhabi Website & App Packages (AED)",
  pricingNote: "Predictable milestone pricing tailored for Abu Dhabi SMEs, clinics, and enterprises.",
  pricingTiers: [
    {
      name: "Abu Dhabi Corporate Site",
      price: "AED 2,000",
      timeline: "10–14 Days",
      features: [
        "5–7 bespoke Next.js pages",
        "Abu Dhabi local SEO & schema",
        "RFQ / WhatsApp lead capture",
        "Fast WebP assets & SSL setup",
      ],
    },
    {
      name: "B2B Portal / E-Commerce",
      price: "AED 5,000",
      timeline: "3–4 Weeks",
      features: [
        "Product / service catalog + search",
        "Optional Arabic (RTL) language switch",
        "AED payment & invoicing hooks",
        "Admin dashboard & analytics",
      ],
    },
    {
      name: "Custom Software / EMR",
      price: "AED 9,000+",
      timeline: "5–8 Weeks",
      features: [
        "React, Node.js & PostgreSQL stack",
        "Multi-role permissions & audit trails",
        "External ERP / API integration",
        "Dedicated post-launch SLA",
      ],
    },
  ],
  faqHeading: "Abu Dhabi Web Development FAQs",
  faqs,
  ctaPrimaryLabel: "Start Your Abu Dhabi Project",
  relatedLinks: [
    { href: "/web-developer-dubai", label: "Web Developer in Dubai" },
    { href: "/web-developer-uae", label: "Web Developer in UAE" },
    { href: "/web-developer-sharjah", label: "Web Developer in Sharjah" },
    { href: "/react-nextjs-developer-dubai", label: "React & Next.js Developer Dubai" },
    { href: "/website-development-cost-dubai", label: "Website Cost in Dubai (AED)" },
    { href: "/case-studies/abate-emr-platform", label: "Abate AS Clinical EMR Case Study" },
    { href: "/case-studies/qint-group", label: "QINT Group Engineering Case Study" },
    { href: "/web-developer-kerala", label: "Web Developer in Kerala" },
  ],
  schema: buildDubaiPageSchema({
    url: PAGE_URL,
    breadcrumbName: "Web Developer in Abu Dhabi",
    serviceName: "Sayyan – Freelance Web Developer in Abu Dhabi",
    serviceDescription:
      "Freelance web developer in Abu Dhabi delivering React, Next.js corporate portals, clinical EMR platforms, and custom web applications.",
    faqs,
  }),
};

export default function WebDeveloperAbuDhabiPage() {
  return <DubaiPageLayout content={content} />;
}
