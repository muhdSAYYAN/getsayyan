import type { Metadata } from "next";
import DubaiPageLayout, { type DubaiPageContent } from "@/components/commonui/DubaiPageLayout";
import { buildDubaiPageSchema } from "@/lib/dubaiSchema";

const PAGE_URL = "https://getsayyan.com/web-developer-sharjah";

export const metadata: Metadata = {
  title: {
    absolute: "Freelance Web Developer in Sharjah | Custom Websites & Apps | Sayyan",
  },
  description:
    "Affordable freelance web developer in Sharjah for SMEs, trading companies, retail & e-commerce. Fast React & Next.js builds. UAE WhatsApp: +971 58 810 3378.",
  keywords: [
    "web developer in Sharjah",
    "freelance web developer Sharjah",
    "website design Sharjah",
    "software developer Sharjah",
    "ecommerce developer Sharjah",
    "affordable web developer Sharjah",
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
    title: "Freelance Web Developer in Sharjah | Sayyan",
    description:
      "Custom websites, POS systems, and e-commerce storefronts for Sharjah businesses. UAE WhatsApp: +971 58 810 3378.",
    url: PAGE_URL,
    siteName: "Sayyan – Web Developer in Sharjah",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Freelance Web Developer in Sharjah | Sayyan",
    description:
      "Affordable React & Next.js web development for Sharjah businesses. UAE: +971 58 810 3378.",
  },
};

const faqs = [
  {
    q: "How affordable is freelance web development in Sharjah?",
    a: "My Sharjah business launch package starts at just AED 1,500—giving local SMEs, trading firms, and retail shops custom Next.js engineering at a fraction of agency pricing.",
  },
  {
    q: "Do you build websites for Sharjah Free Zone (SAIF Zone / Shams) businesses?",
    a: "Yes. Many SAIF Zone, Shams, and Hamriyah Free Zone companies need clean, credible websites quickly to support corporate banking, supplier onboarding, and B2B inquiries. Starter sites launch in 7–10 days.",
  },
  {
    q: "Can you connect my Sharjah website directly to WhatsApp for orders?",
    a: "Yes. I specialize in high-converting WhatsApp order and inquiry workflows (like the production system built for Vazhayil Natural) so customers in Sharjah and Dubai can order or book in one tap.",
  },
  {
    q: "Do you build POS and inventory systems for Sharjah retail and wholesale shops?",
    a: "Yes. I have shipped real-world retail POS and stock dashboards using React, Node.js, and MongoDB/PostgreSQL—ideal for Sharjah trading and distribution businesses.",
  },
];

const content: DubaiPageContent = {
  breadcrumb: "Web Developer in Sharjah",
  h1Prefix: "FREELANCE WEB DEVELOPER IN",
  h1Highlight: "SHARJAH, UAE",
  introParagraphs: [
    "Sharjah’s thriving SME, manufacturing, education, and trading ecosystem—across Al Majaz, Al Nahda, Muwaileh, SAIF Zone, and Hamriyah Free Zone—relies heavily on trust, speed, and practical digital tools. As a freelance web developer serving Sharjah, I help local business owners launch modern websites, online catalogs, and retail management software without paying inflated agency rates.",
    "Whether you are establishing a newly licensed Sharjah Media City (Shams) consultancy, running a wholesale distribution business in Industrial Area, or expanding a retail shop into online ordering, I build custom React and Next.js platforms engineered to rank locally and drive instant WhatsApp inquiries.",
    "Message or call directly on UAE WhatsApp (+971 58 810 3378) or my India line (+91 80862 32426) for a straightforward quote in AED.",
  ],
  whyHeading: "Why Sharjah SMEs & Free Zone Founders Hire Me",
  whyPoints: [
    "SME-friendly AED pricing starting at AED 1,500 with zero recurring agency lock-in",
    "Rapid 7–10 day turnaround ideal for newly registered Shams & SAIF Zone companies",
    "Direct WhatsApp Business inquiry & catalog ordering built into every landing page",
    "Proven retail POS & warehouse inventory dashboard expertise for trading firms",
    "Malayalam, English & Hindi fluency—ideal for Sharjah’s diverse business community",
    "Fast Next.js hosting with low monthly overhead and 99.9% uptime",
  ],
  servicesHeading: "Practical Digital Solutions for Sharjah Businesses",
  services: [
    {
      title: "Free Zone & Corporate Verification Sites",
      desc: "Clean, authoritative company websites structured to establish instant credibility for bank account opening, vendor registration, and B2B leads.",
    },
    {
      title: "WhatsApp-First Catalog Storefronts",
      desc: "Showcases for Sharjah boutiques, bakeries, electronics traders, and service providers where shoppers browse fast and submit orders directly to WhatsApp.",
    },
    {
      title: "Retail POS & Stock Control Dashboards",
      desc: "Custom web-based billing, barcode inventory, and daily sales analytics modeled on the Chocolate POS platform I engineered.",
    },
    {
      title: "Education & Training Portals",
      desc: "Student inquiry funnels, course catalogs, and lightweight learning portals for Sharjah academies and coaching institutes.",
    },
  ],
  deepDiveHeading: "Built for Real-World Sharjah Commerce",
  deepDiveParagraphs: [
    "Many small businesses in Sharjah get burned by cheap drag-and-drop websites that look broken on mobile phones, fail to show up on Google Maps searches, or go offline when a theme license expires. I take the opposite approach: clean, hand-crafted React and Next.js code that loads instantaneously even on 4G mobile data.",
    "Because you work directly with me on UAE WhatsApp (+971 58 810 3378), revisions happen quickly, pricing stays honest, and your business gets a digital asset designed to generate leads for years.",
  ],
  processHeading: "Fast 4-Step Build Process for Sharjah Clients",
  processSteps: [
    {
      step: "01 / Chat",
      title: "Quick WhatsApp Brief",
      desc: "Share your trade name, services, and sample references on WhatsApp (+971 58 810 3378) in 10 minutes.",
    },
    {
      step: "02 / Plan",
      title: "Fixed AED Proposal",
      desc: "Receive a clear itemised AED quote and delivery date—no hidden hosting traps or add-on surprises.",
    },
    {
      step: "03 / Build",
      title: "Live Preview Link",
      desc: "Review your website live on your phone within days and request direct tweaks before launch.",
    },
    {
      step: "04 / Live",
      title: "Domain & Google Indexing",
      desc: "Connect your .ae or .com domain, verify Google Search Console, and start capturing Sharjah leads.",
    },
  ],
  pricingHeading: "Sharjah Small Business & SME Packages (AED)",
  pricingNote: "Affordable fixed-fee packages designed specifically for Sharjah startups, traders, and retail brands.",
  pricingTiers: [
    {
      name: "Sharjah SME Launch",
      price: "AED 1,500",
      timeline: "7–10 Days",
      features: [
        "Clean 4–5 page responsive website",
        "Direct UAE WhatsApp inquiry button",
        "Sharjah & UAE local SEO tags",
        "Fast static hosting setup",
      ],
    },
    {
      name: "Sharjah Catalog & Store",
      price: "AED 3,800",
      timeline: "2–3 Weeks",
      features: [
        "Product showcase + category filters",
        "WhatsApp cart or online checkout",
        "Admin panel to update products",
        "Google Analytics & speed tuning",
      ],
    },
    {
      name: "Custom POS / Operations App",
      price: "AED 7,500+",
      timeline: "4–6 Weeks",
      features: [
        "React, Node.js & MongoDB/PostgreSQL",
        "Inventory, billing & staff logins",
        "Daily PDF & Excel sales exports",
        "Ongoing maintenance & support",
      ],
    },
  ],
  faqHeading: "Sharjah Web Development FAQs",
  faqs,
  ctaPrimaryLabel: "Launch Your Sharjah Website",
  relatedLinks: [
    { href: "/web-developer-dubai", label: "Web Developer in Dubai" },
    { href: "/web-developer-uae", label: "Web Developer in UAE" },
    { href: "/web-developer-abu-dhabi", label: "Web Developer in Abu Dhabi" },
    { href: "/ecommerce-website-development-dubai", label: "E-Commerce Website Dubai" },
    { href: "/website-development-cost-dubai", label: "Website Cost in Dubai (AED)" },
    { href: "/case-studies/chocolate-pos-dashboard", label: "Chocolate POS Case Study" },
    { href: "/case-studies/vazhayil-natural", label: "Vazhayil Natural Case Study" },
    { href: "/web-developer-malappuram", label: "Web Developer in Malappuram" },
  ],
  schema: buildDubaiPageSchema({
    url: PAGE_URL,
    breadcrumbName: "Web Developer in Sharjah",
    serviceName: "Sayyan – Freelance Web Developer in Sharjah",
    serviceDescription:
      "Affordable freelance web developer in Sharjah building Next.js business websites, WhatsApp storefronts, and retail POS software.",
    faqs,
  }),
};

export default function WebDeveloperSharjahPage() {
  return <DubaiPageLayout content={content} />;
}
