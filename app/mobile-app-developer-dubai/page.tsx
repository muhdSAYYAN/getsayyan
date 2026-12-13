import type { Metadata } from "next";
import DubaiPageLayout, { type DubaiPageContent } from "@/components/commonui/DubaiPageLayout";
import { buildDubaiPageSchema } from "@/lib/dubaiSchema";

const PAGE_URL = "https://getsayyan.com/mobile-app-developer-dubai";

export const metadata: Metadata = {
  title: {
    absolute: "Freelance Mobile App Developer in Dubai | React Native iOS & Android | Sayyan",
  },
  description:
    "Hire a freelance mobile app developer in Dubai for React Native iOS & Android apps, Node.js backends & store publishing. UAE WhatsApp: +971 58 810 3378.",
  keywords: [
    "mobile app developer Dubai",
    "freelance app developer Dubai",
    "React Native developer Dubai",
    "iOS Android app developer UAE",
    "mobile app development Dubai",
    "app developer UAE",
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
    title: "Freelance Mobile App Developer in Dubai | React Native | Sayyan",
    description:
      "Cross-platform iOS & Android mobile apps built with React Native & Node.js for Dubai startups and businesses. +971 58 810 3378.",
    url: PAGE_URL,
    siteName: "Sayyan – Mobile App Developer Dubai",
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mobile App Developer in Dubai | Sayyan",
    description:
      "React Native iOS & Android apps for Dubai businesses. UAE: +971 58 810 3378.",
  },
};

const faqs = [
  {
    q: "Do you build both iOS and Android apps from one codebase for Dubai startups?",
    a: "Yes. Using React Native and TypeScript, I ship native-feeling iOS and Android applications from a unified codebase—cutting Dubai app development cost and time-to-market nearly in half compared to maintaining two separate native teams.",
  },
  {
    q: "How much does mobile app development cost in Dubai?",
    a: "A focused cross-platform MVP (booking, catalog, or companion app) starts from AED 6,500, while full-featured customer + admin apps with real-time notifications, UAE payments, and custom Node.js backends start from AED 11,000+.",
  },
  {
    q: "Do you handle Apple App Store and Google Play Store submission?",
    a: "Yes. I guide your Dubai organization through Apple Developer and Google Play Console setup, build signing, privacy declarations, and store review compliance.",
  },
  {
    q: "Can the mobile app connect to an existing website or ERP database?",
    a: "Yes. I build custom REST APIs with Node.js, Express, PostgreSQL, or MongoDB so your Dubai web portal and mobile app share real-time users, orders, and inventory.",
  },
];

const content: DubaiPageContent = {
  breadcrumb: "Mobile App Developer Dubai",
  h1Prefix: "FREELANCE MOBILE APP DEVELOPER IN",
  h1Highlight: "DUBAI, UAE",
  introParagraphs: [
    "With smartphone penetration in the UAE among the highest globally, Dubai customers expect seamless mobile experiences for booking services, tracking deliveries, managing clinic appointments, and placing repeat orders. As a freelance mobile app developer serving Dubai, I engineer cross-platform iOS and Android applications using React Native paired with scalable Node.js backends.",
    "Building separately in Swift and Kotlin often prices early-stage Dubai startups and SMEs out of the market. React Native allows us to launch crisp, responsive iOS and Android apps from a single TypeScript codebase—keeping animations smooth, offline states resilient, and long-term maintenance affordable.",
    "Message me on UAE WhatsApp (+971 58 810 3378) or India (+91 80862 32426) to scope your mobile app MVP and web admin dashboard in AED.",
  ],
  whyHeading: "Why Dubai Founders Build Mobile Apps With React Native & Me",
  whyPoints: [
    "Single TypeScript / React Native codebase targeting both iOS App Store & Google Play",
    "Unified backend API & web admin panel built simultaneously in Node.js & PostgreSQL/MongoDB",
    "UAE payment gateway support (Apple Pay, Stripe UAE, Telr) and push notification setup",
    "Offline-tolerant data caching and smooth 60fps gestures for daily-use utility apps",
    "40–60% lower build cost compared to traditional Dubai mobile app agencies",
    "Full store submission assistance and post-launch OS update maintenance",
  ],
  servicesHeading: "Mobile App Solutions for Dubai & UAE Businesses",
  services: [
    {
      title: "On-Demand Service & Booking Apps",
      desc: "Home services, salon scheduling, fitness studios, and clinic appointment apps with calendar slots, reminders, and WhatsApp confirmations.",
    },
    {
      title: "Mobile Commerce & Loyalty Apps",
      desc: "Fast native-feel shopping apps synced directly with your Next.js e-commerce catalog, promo wallet, and instant UAE checkout.",
    },
    {
      title: "Field Staff, Delivery & Warehouse Apps",
      desc: "Internal operations apps for Dubai logistics teams—QR scanning, proof-of-delivery signatures, and live stock updates.",
    },
    {
      title: "Startup MVPs With Web Dashboards",
      desc: "Complete consumer mobile app + browser admin portal shipped fast so Dubai founders can validate traction and pitch investors.",
    },
  ],
  deepDiveHeading: "Web + Mobile Synchronization Built From Day One",
  deepDiveParagraphs: [
    "A great mobile app rarely lives in isolation—your staff in Dubai needs a fast web dashboard to approve bookings, update prices, and export reports, while customers interact on iOS and Android. Because I build both React/Next.js web portals and React Native mobile apps, your data model stays unified from day one.",
    "You avoid the communication breakdowns common when separate freelancers handle mobile UI, web admin, and backend APIs.",
  ],
  processHeading: "4-Stage Dubai Mobile App Delivery Process",
  processSteps: [
    {
      step: "01 / Flow",
      title: "User Journey & MVP Scope",
      desc: "Prioritize core screens for v1 launch so you reach UAE users quickly without scope bloat.",
    },
    {
      step: "02 / Prototype",
      title: "Screen Design & API Spec",
      desc: "Finalize iOS/Android UI flows, push triggers, and backend endpoints with fixed AED milestones.",
    },
    {
      step: "03 / Build",
      title: "TestFlight & APK Previews",
      desc: "Install live development builds on your own iPhone and Android device throughout the build.",
    },
    {
      step: "04 / Publish",
      title: "App Store & Play Launch",
      desc: "Handle store assets, review guidelines, crash monitoring, and production backend deployment.",
    },
  ],
  pricingHeading: "Dubai Mobile App Development Packages (AED)",
  pricingNote: "Cross-platform iOS + Android builds with full source code and backend ownership.",
  pricingTiers: [
    {
      name: "Mobile App MVP",
      price: "AED 6,500",
      timeline: "3–4 Weeks",
      features: [
        "React Native iOS & Android build",
        "Core user auth & 6–8 key screens",
        "REST API integration",
        "TestFlight & APK test builds",
      ],
    },
    {
      name: "Full App + Web Admin",
      price: "AED 11,500",
      timeline: "5–7 Weeks",
      features: [
        "Customer mobile app + Next.js admin panel",
        "Push notifications & booking/order flows",
        "UAE payment gateway integration",
        "App Store & Play Store submission support",
      ],
    },
    {
      name: "Custom Enterprise / SaaS App",
      price: "AED 18,000+",
      timeline: "8–10 Weeks",
      features: [
        "Multi-role driver, vendor & customer apps",
        "Real-time tracking / complex ERP sync",
        "Bilingual EN / AR RTL mobile UI",
        "Dedicated SLA maintenance",
      ],
    },
  ],
  faqHeading: "Dubai Mobile App Development FAQs",
  faqs,
  ctaPrimaryLabel: "Scope Your Dubai Mobile App",
  relatedLinks: [
    { href: "/web-developer-dubai", label: "Web Developer in Dubai" },
    { href: "/react-nextjs-developer-dubai", label: "React & Next.js Developer Dubai" },
    { href: "/ecommerce-website-development-dubai", label: "E-Commerce Website Dubai" },
    { href: "/website-development-cost-dubai", label: "Website Cost in Dubai (AED)" },
    { href: "/services/mobile-app-development", label: "Mobile App Service Overview" },
    { href: "/web-developer-uae", label: "Web Developer in UAE" },
    { href: "/web-developer-abu-dhabi", label: "Web Developer in Abu Dhabi" },
    { href: "/web-developer-kerala", label: "Web Developer in Kerala" },
  ],
  schema: buildDubaiPageSchema({
    url: PAGE_URL,
    breadcrumbName: "Mobile App Developer Dubai",
    serviceName: "Sayyan – Mobile App Developer in Dubai",
    serviceDescription:
      "Freelance React Native mobile app developer in Dubai building iOS and Android apps paired with Node.js backends and web admin dashboards.",
    faqs,
  }),
};

export default function MobileAppDeveloperDubaiPage() {
  return <DubaiPageLayout content={content} />;
}
