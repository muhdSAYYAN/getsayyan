import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/commonui/Navbar";
import { Footer } from "@/components/commonui/Footer";
import DualContactCta from "@/components/commonui/DualContactCta";
import { CheckCircle2 } from "lucide-react";
import { buildKeralaPageSchema } from "@/lib/keralaSchema";

const PAGE_URL = "https://getsayyan.com/web-developer-kochi";

export const metadata: Metadata = {
  title: "Freelance Web & Software Developer in Kochi (Ernakulam) | Sayyan",
  description:
    "Hire a freelance web, software & app developer serving Kochi and Ernakulam, Kerala. Custom React, Next.js websites, e-commerce & React Native mobile apps. Fixed-fee pricing.",
  keywords: [
    "web developer in Kochi",
    "freelance web developer Kochi",
    "software developer Kochi",
    "app developer Kochi",
    "web developer Ernakulam",
    "Next.js developer Kochi",
    "React developer Kochi",
    "hire web developer Kochi",
  ],
  alternates: { canonical: PAGE_URL },
  other: {
    "geo.region": "IN-KL",
    "geo.placename": "Manjeri, Kerala",
    "geo.position": "11.1104106;76.1205454",
    ICBM: "11.1104106, 76.1205454",
  },
  openGraph: {
    title: "Freelance Web & Software Developer in Kochi (Ernakulam) | Sayyan",
    description:
      "Custom websites, React/Next.js web apps, e-commerce, and mobile apps for Kochi & Ernakulam startups and enterprises.",
    url: PAGE_URL,
    siteName: "Sayyan – Freelance Developer Kochi",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Freelance Web & Software Developer in Kochi | Sayyan",
    description:
      "Custom React, Next.js, and MERN applications for businesses across Kochi & Ernakulam.",
  },
};

const faqs = [
  {
    q: "Do you work with startups and businesses in Kochi and Infopark / Kakkanad?",
    a: "Yes. I collaborate directly with Kochi founders, agencies, and businesses across Kakkanad, Edappally, MG Road, and Ernakulam—delivering React, Next.js, and MERN platforms with fixed-fee milestone pricing.",
  },
  {
    q: "What services do you provide for Kochi clients?",
    a: "Full-stack web development, e-commerce storefronts, SaaS & operational software, and React Native iOS/Android mobile apps—backed by 3+ years of production engineering experience.",
  },
];

const pageSchema = buildKeralaPageSchema({
  url: PAGE_URL,
  breadcrumbName: "Web Developer Kochi",
  serviceName: "Freelance Web & Software Development in Kochi",
  serviceType: "Freelance Web Development",
  serviceDescription:
    "Custom web, software, and mobile app development serving businesses and startups in Kochi and Ernakulam, Kerala.",
  areaServed: ["Kochi", "Ernakulam", "Kerala", "India"],
  faqs,
});

export default function WebDeveloperKochiPage() {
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
          <span className="text-white/80">Web Developer Kochi</span>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tighter leading-none mb-8">
          WEB DEVELOPER IN{" "}
          <span className="bg-gradient-to-r from-white via-neutral-400 to-neutral-600 bg-clip-text text-transparent">
            KOCHI
          </span>
        </h1>

        <p className="text-xl text-neutral-300 leading-relaxed mb-5">
          Serving businesses, agencies, and startups across <strong className="text-white">Kochi and Ernakulam, Kerala</strong> — I engineer fast, custom{" "}
          <strong className="text-white">React &amp; Next.js websites, custom software, e-commerce storefronts, and mobile apps</strong> from my Kerala studio.
        </p>
        <p className="text-lg text-neutral-400 leading-relaxed mb-12">
          Get senior full-stack engineering quality directly—zero agency markup, fixed milestone pricing, and proven production delivery across retail, healthcare, and GCC enterprise portals.
        </p>

        <div className="bg-white/[0.02] border border-white/10 rounded-3xl p-8 md:p-12 mb-12 backdrop-blur-xl">
          <h2 className="text-2xl font-bold mb-6">Why Kochi &amp; Ernakulam Clients Choose Direct Engineering:</h2>
          <ul className="space-y-4 text-neutral-300 text-base md:text-lg">
            {[
              "Custom Next.js & React architecture engineered for Core Web Vitals and local Kochi SEO",
              "Direct 1-on-1 developer collaboration via Google Meet, WhatsApp, and GitHub",
              "Full-stack Node.js, PostgreSQL & MongoDB software, POS, and EMR experience",
              "Transparent fixed-fee quotes—no hourly billing surprises",
              "Mobile-first UI with under 2% deviation from Figma specifications",
              "Cross-border capability for Kochi brands also expanding into Dubai & GCC",
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-4">
                <CheckCircle2 className="w-6 h-6 text-slate-300 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-4 mb-14">
          <h2 className="text-2xl font-bold">Kochi Web Development FAQs</h2>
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
            { href: "/software-developer-kerala", label: "Software Developer Kerala" },
            { href: "/app-developer-kerala", label: "App Developer Kerala" },
            { href: "/web-developer-malappuram", label: "Malappuram" },
            { href: "/web-developer-kozhikode", label: "Kozhikode" },
            { href: "/web-developer-dubai", label: "Web Developer Dubai" },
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
            Looking for a freelance web, software, or app developer for your Kochi business?
          </p>
          <DualContactCta
            variant="india-primary"
            primaryLabel="Hire Me for Your Kochi Project"
            secondaryLinkHref="/web-developer-kerala"
            secondaryLinkLabel="All Kerala Services"
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}
