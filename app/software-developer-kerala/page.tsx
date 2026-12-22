import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/commonui/Navbar";
import { Footer } from "@/components/commonui/Footer";
import DualContactCta from "@/components/commonui/DualContactCta";
import { CheckCircle2 } from "lucide-react";
import { buildKeralaPageSchema } from "@/lib/keralaSchema";

const PAGE_URL = "https://getsayyan.com/software-developer-kerala";

export const metadata: Metadata = {
  title: "Freelance Software Developer in Kerala — Malappuram, Kozhikode, Kochi | Sayyan",
  description:
    "Hire an experienced freelance software developer in Kerala (Manjeri, Malappuram, Kozhikode, Kochi). Custom ERP, POS, billing, clinic EMR & SaaS software built with React, Node.js & PostgreSQL.",
  keywords: [
    "software developer in Kerala",
    "freelance software developer Kerala",
    "custom software development Kerala",
    "software developer Malappuram",
    "software developer Kozhikode",
    "software developer Kochi",
    "software developer Perinthalmanna",
    "billing software developer Kerala",
    "POS software developer Kerala",
    "hospital software developer Kerala",
    "MERN stack developer Kerala",
  ],
  alternates: { canonical: PAGE_URL },
  other: {
    "geo.region": "IN-KL",
    "geo.placename": "Manjeri, Kerala",
    "geo.position": "11.1104106;76.1205454",
    ICBM: "11.1104106, 76.1205454",
  },
  openGraph: {
    title: "Freelance Software Developer in Kerala | Malappuram, Kozhikode, Kochi | Sayyan",
    description:
      "Custom web software, POS, warehouse, and clinic EMR platforms engineered in Kerala with React, Node.js & PostgreSQL.",
    url: PAGE_URL,
    siteName: "Sayyan – Freelance Developer Kerala",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Freelance Software Developer in Kerala | Sayyan",
    description:
      "Custom business software, POS, EMR, and SaaS applications built by a Manjeri, Kerala software engineer.",
  },
};

const faqs = [
  {
    q: "What kind of custom software do you build for businesses in Kerala?",
    a: "I build browser-based POS billing systems, warehouse & inventory management software, clinic Electronic Medical Records (EMR), educational portals, and custom SaaS applications using React, Next.js, Node.js, PostgreSQL, and MongoDB.",
  },
  {
    q: "Can we meet in person in Malappuram, Kozhikode, or Perinthalmanna?",
    a: "Yes! My office is located near Kacherippadi Stand, Manjeri, Malappuram, Kerala 676123 (+91 80862 32426). I regularly meet clients in person across Malappuram, Manjeri, Perinthalmanna, and Kozhikode, and collaborate remotely with Kochi and across India.",
  },
  {
    q: "Do you provide source code ownership and post-launch support?",
    a: "Yes. Unlike template vendors that lock you into monthly per-terminal fees, you receive clean, documented code and full ownership alongside optional ongoing maintenance and feature upgrades.",
  },
];

const pageSchema = buildKeralaPageSchema({
  url: PAGE_URL,
  breadcrumbName: "Software Developer Kerala",
  serviceName: "Custom Software Development in Kerala",
  serviceType: "Freelance Software Development",
  serviceDescription:
    "Custom web software, POS billing dashboards, clinical EMR, warehouse systems, and SaaS applications built in Kerala using React, Next.js, Node.js, and PostgreSQL.",
  areaServed: ["Kerala", "Malappuram", "Manjeri", "Kozhikode", "Perinthalmanna", "Kochi", "India"],
  faqs,
});

export default function SoftwareDeveloperKeralaPage() {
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
          <span className="text-white/80">Software Developer Kerala</span>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tighter leading-none mb-8">
          FREELANCE SOFTWARE DEVELOPER IN{" "}
          <span className="bg-gradient-to-r from-white via-neutral-400 to-neutral-600 bg-clip-text text-transparent">
            KERALA
          </span>
        </h1>

        <p className="text-xl text-neutral-300 leading-relaxed mb-5">
          Based near Kacherippadi Stand in <strong className="text-white">Manjeri, Malappuram</strong>, I am a freelance{" "}
          <strong className="text-white">software developer in Kerala</strong> engineering custom cloud software, retail POS systems, warehouse inventory dashboards, and clinical EMR portals for businesses across{" "}
          <strong className="text-white">Malappuram, Kozhikode, Perinthalmanna, Kochi, and Thrissur</strong>.
        </p>
        <p className="text-lg text-neutral-400 leading-relaxed mb-12">
          With 3+ years of production software engineering experience across healthcare (Abate AS), retail billing (Chocolate POS), and GCC enterprise portals (QINT Group), you get reliable full-stack delivery directly from the developer—at transparent fixed-fee pricing.
        </p>

        <div className="bg-white/[0.02] border border-white/10 rounded-3xl p-8 md:p-12 mb-12 backdrop-blur-xl">
          <h2 className="text-2xl font-bold mb-6">Why Kerala Businesses Choose Custom Software Over Rigid Tools:</h2>
          <ul className="space-y-4 text-neutral-300 text-base md:text-lg">
            {[
              "Built around your exact billing, GST, stock, and multi-branch approval workflow",
              "Direct 1-on-1 collaboration—meet in person across Malappuram, Kozhikode & Perinthalmanna",
              "Full-stack React, Next.js, Node.js, PostgreSQL & MongoDB architecture",
              "Zero per-user monthly licensing fees—own your database and software outright",
              "Proven production deployments across clinics, retail outlets, and research labs",
              "Seamless REST API integration with WhatsApp alerts, Razorpay, and mobile apps",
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
              title: "Retail POS & Billing Software",
              desc: "Fast touch/keyboard checkout, live stock deduction, GST receipts, and daily profit analytics tailored for Kerala supermarkets, cafes, and showrooms.",
            },
            {
              title: "Clinic & Hospital EMR Portals",
              desc: "Digital patient registration, doctor consultation notes, prescriptions, lab records, and Buktor-style appointment scheduling.",
            },
            {
              title: "Warehouse & Distribution Systems",
              desc: "Barcode-ready stock inward/outward tracking, dealer order portals, and branch inventory synchronization.",
            },
            {
              title: "Custom SaaS & Academic Systems",
              desc: "Multi-user web platforms, e-learning portals, and structured final-year/capstone engineering mentorship.",
            },
          ].map((srv) => (
            <div key={srv.title} className="bg-white/[0.02] border border-white/10 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-white mb-2">{srv.title}</h3>
              <p className="text-neutral-400 text-sm leading-relaxed">{srv.desc}</p>
            </div>
          ))}
        </div>

        <div className="space-y-4 mb-14">
          <h2 className="text-2xl font-bold">Kerala Software Development FAQs</h2>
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
            { href: "/app-developer-kerala", label: "App Developer in Kerala" },
            { href: "/web-developer-malappuram", label: "Malappuram" },
            { href: "/web-developer-kozhikode", label: "Kozhikode" },
            { href: "/web-developer-kochi", label: "Kochi" },
            { href: "/software-developer-dubai", label: "Software Developer Dubai" },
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
            Need custom business software built in Malappuram, Kozhikode, Kochi, or anywhere in Kerala?
          </p>
          <DualContactCta
            variant="india-primary"
            primaryLabel="Discuss Your Kerala Software Project"
            secondaryLinkHref="/case-studies"
            secondaryLinkLabel="View Case Studies"
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}
