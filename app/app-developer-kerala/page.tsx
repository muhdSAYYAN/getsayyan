import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/commonui/Navbar";
import { Footer } from "@/components/commonui/Footer";
import DualContactCta from "@/components/commonui/DualContactCta";
import { CheckCircle2 } from "lucide-react";
import { buildKeralaPageSchema } from "@/lib/keralaSchema";

const PAGE_URL = "https://getsayyan.com/app-developer-kerala";

export const metadata: Metadata = {
  title: "Freelance Mobile App Developer in Kerala — Android & iOS | Sayyan",
  description:
    "Hire a freelance mobile app developer in Kerala (Malappuram, Kozhikode, Kochi, Perinthalmanna). Cross-platform React Native iOS & Android apps with Node.js backends & Razorpay.",
  keywords: [
    "app developer in Kerala",
    "mobile app developer Kerala",
    "freelance app developer Kerala",
    "Android app developer Kerala",
    "iOS app developer Kerala",
    "React Native developer Kerala",
    "app developer Malappuram",
    "app developer Kozhikode",
    "app developer Kochi",
    "mobile app development Kerala",
  ],
  alternates: { canonical: PAGE_URL },
  other: {
    "geo.region": "IN-KL",
    "geo.placename": "Manjeri, Kerala",
    "geo.position": "11.1104106;76.1205454",
    ICBM: "11.1104106, 76.1205454",
  },
  openGraph: {
    title: "Freelance Mobile App Developer in Kerala | React Native iOS & Android | Sayyan",
    description:
      "Cross-platform iOS & Android mobile app development for startups and businesses across Kerala—Malappuram, Kozhikode, Perinthalmanna & Kochi.",
    url: PAGE_URL,
    siteName: "Sayyan – App Developer Kerala",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Freelance Mobile App Developer in Kerala | Sayyan",
    description:
      "Cross-platform React Native iOS & Android apps engineered in Kerala with Node.js backends.",
  },
};

const faqs = [
  {
    q: "Do you build both Android and iOS apps from one codebase?",
    a: "Yes. Using React Native and TypeScript, I build both Android (Google Play) and iOS (Apple App Store) apps from a single shared codebase—saving Kerala startups up to 40% in development cost and delivery time.",
  },
  {
    q: "Can my mobile app connect to an admin web dashboard and Razorpay/UPI?",
    a: "Yes. Every mobile app can be paired with a Next.js web admin panel, Node.js REST API, PostgreSQL/MongoDB database, push notifications, and Razorpay / UPI / Stripe payments.",
  },
  {
    q: "Where in Kerala do you offer in-person mobile app consultations?",
    a: "My office is in Manjeri, Malappuram (676123), and I offer in-person meetings across Malappuram, Kozhikode (Calicut), and Perinthalmanna—plus remote collaboration for Kochi, Trivandrum, and Dubai/UAE clients.",
  },
];

const pageSchema = buildKeralaPageSchema({
  url: PAGE_URL,
  breadcrumbName: "App Developer Kerala",
  serviceName: "Mobile App Development in Kerala",
  serviceType: "Freelance Mobile App Development",
  serviceDescription:
    "Cross-platform iOS and Android mobile app development in Kerala using React Native, TypeScript, and Node.js REST APIs.",
  areaServed: ["Kerala", "Malappuram", "Manjeri", "Kozhikode", "Perinthalmanna", "Kochi", "India"],
  faqs,
});

export default function AppDeveloperKeralaPage() {
  return (
    <div className="relative min-h-screen flex flex-col justify-between overflow-x-hidden text-white pt-32 bg-transparent">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }}
      />
      <Navbar />

      <main className="max-w-4xl mx-auto px-6 py-12 flex-grow w-full">
        <div className="flex items-center gap-2 text-xs tracking-widest text-white/40 uppercase mb-8">
          <Link href="/" className="hover:text-white transition-colors">Home</Link>
          <span>/</span>
          <span className="text-white/80">App Developer Kerala</span>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tighter leading-none mb-8">
          MOBILE APP DEVELOPER IN{" "}
          <span className="bg-gradient-to-r from-white via-neutral-400 to-neutral-600 bg-clip-text text-transparent">
            KERALA
          </span>
        </h1>

        <p className="text-xl text-neutral-300 leading-relaxed mb-5">
          Looking for a skilled freelance <strong className="text-white">mobile app developer in Kerala</strong>? From my studio in{" "}
          <strong className="text-white">Manjeri, Malappuram</strong>, I build fast, native-feel Android and iOS applications using{" "}
          <strong className="text-white">React Native, TypeScript, and Node.js</strong> for startups, healthcare clinics, retail brands, and service businesses across{" "}
          <strong className="text-white">Malappuram, Kozhikode, Perinthalmanna, and Kochi</strong>.
        </p>
        <p className="text-lg text-neutral-400 leading-relaxed mb-12">
          Instead of paying twice for separate Android and iOS teams, launch on both Google Play and the Apple App Store from one maintainable codebase—complete with a web admin panel and fixed-fee milestone pricing.
        </p>

        <div className="bg-white/[0.02] border border-white/10 rounded-3xl p-8 md:p-12 mb-12 backdrop-blur-xl">
          <h2 className="text-2xl font-bold mb-6">Why Startups &amp; Businesses in Kerala Hire Me for Mobile Apps:</h2>
          <ul className="space-y-4 text-neutral-300 text-base md:text-lg">
            {[
              "Single React Native codebase targeting both Android & iOS—40% faster launch",
              "Unified Node.js / PostgreSQL / MongoDB backend + Next.js web admin dashboard",
              "UPI, Razorpay, Stripe & WhatsApp OTP / notification integrations",
              "Offline-first caching for smooth performance even on low-bandwidth mobile networks",
              "Complete Play Store & App Store release assistance and post-launch maintenance",
              "Local Kerala consultations in Malappuram, Kozhikode & Perinthalmanna",
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-4">
                <CheckCircle2 className="w-6 h-6 text-slate-300 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
          {[
            {
              title: "E-Commerce & Delivery Apps",
              desc: "Catalog browsing, cart, UPI/Razorpay checkout, order tracking, and push alerts synced directly with your store inventory.",
            },
            {
              title: "Clinic & Service Booking Apps",
              desc: "Doctor appointments, home-service scheduling, slot reminders, and customer history portals.",
            },
            {
              title: "Field Sales & Warehouse Apps",
              desc: "QR/barcode scanning, delivery confirmations, and real-time dealer order entry for Kerala distributors.",
            },
            {
              title: "Startup MVP Mobile + Web",
              desc: "Rapid 4-to-6 week MVP builds so Kerala founders can validate users and pitch investors quickly.",
            },
          ].map((srv) => (
            <div key={srv.title} className="bg-white/[0.02] border border-white/10 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-white mb-2">{srv.title}</h3>
              <p className="text-neutral-400 text-sm leading-relaxed">{srv.desc}</p>
            </div>
          ))}
        </div>

        <div className="space-y-4 mb-14">
          <h2 className="text-2xl font-bold">Kerala Mobile App Development FAQs</h2>
          {faqs.map((faq) => (
            <div key={faq.q} className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 space-y-2">
              <h3 className="text-base font-bold text-white">{faq.q}</h3>
              <p className="text-sm text-neutral-300 leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 mb-12 flex flex-wrap gap-2.5">
          {[
            { href: "/web-developer-kerala", label: "Web Developer in Kerala" },
            { href: "/software-developer-kerala", label: "Software Developer in Kerala" },
            { href: "/web-developer-malappuram", label: "Malappuram" },
            { href: "/web-developer-kozhikode", label: "Kozhikode" },
            { href: "/web-developer-kochi", label: "Kochi" },
            { href: "/mobile-app-developer-dubai", label: "Mobile App Developer Dubai" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="px-4 py-2 rounded-full border border-white/15 bg-white/5 hover:bg-white hover:text-black text-xs font-medium text-neutral-200 transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="text-center">
          <p className="text-neutral-400 mb-6 text-sm">
            Ready to build your Android &amp; iOS mobile app in Kerala? Let&apos;s plan your MVP.
          </p>
          <DualContactCta
            variant="india-primary"
            primaryLabel="Start Your Kerala App Project"
            secondaryLinkHref="/services/mobile-app-development"
            secondaryLinkLabel="Mobile App Service Details"
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}
