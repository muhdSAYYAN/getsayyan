import Link from "next/link";
import { ArrowRight, MapPin, Phone, MessageCircle, Globe2 } from "lucide-react";

const dubaiPages = [
  {
    href: "/web-developer-dubai",
    title: "Freelance Web Developer in Dubai",
    desc: "Custom Next.js websites, corporate portals, and high-converting landing pages tailored for Dubai businesses.",
  },
  {
    href: "/web-developer-uae",
    title: "Web Developer in UAE",
    desc: "Full-stack React, Node.js, and MERN applications serving enterprises and startups across all seven Emirates.",
  },
  {
    href: "/web-developer-abu-dhabi",
    title: "Web Developer in Abu Dhabi",
    desc: "Secure, high-availability web software, government-ready portals, and dashboards for Abu Dhabi organizations.",
  },
  {
    href: "/web-developer-sharjah",
    title: "Web Developer in Sharjah",
    desc: "Fast, multilingual-ready business websites and custom systems built for Sharjah SMEs and retail brands.",
  },
  {
    href: "/ecommerce-website-development-dubai",
    title: "E-Commerce Website Development Dubai",
    desc: "Custom online stores with AED payments, WhatsApp checkout, VAT-ready invoicing, and fast Core Web Vitals.",
  },
  {
    href: "/react-nextjs-developer-dubai",
    title: "React & Next.js Developer Dubai",
    desc: "Dedicated TypeScript, React, and Next.js frontend & full-stack engineering for SaaS and digital products.",
  },
  {
    href: "/software-developer-dubai",
    title: "Software Developer in Dubai",
    desc: "Custom SaaS, POS, clinical EMR, and warehouse software engineered with TypeScript, Node.js & PostgreSQL.",
  },
  {
    href: "/mobile-app-developer-dubai",
    title: "Mobile App Developer Dubai",
    desc: "Cross-platform React Native iOS & Android apps engineered for UAE startups, delivery, and booking platforms.",
  },
  {
    href: "/website-development-cost-dubai",
    title: "Website Development Cost in Dubai",
    desc: "Transparent fixed-fee AED packages from business websites to custom full-stack SaaS & e-commerce.",
  },
];

const keralaPages = [
  { href: "/web-developer-kerala", label: "Web Developer Kerala" },
  { href: "/software-developer-kerala", label: "Software Developer Kerala" },
  { href: "/app-developer-kerala", label: "App Developer Kerala" },
  { href: "/web-developer-malappuram", label: "Malappuram" },
  { href: "/web-developer-kozhikode", label: "Kozhikode" },
  { href: "/web-developer-perinthalmanna", label: "Perinthalmanna" },
  { href: "/web-developer-kochi", label: "Kochi" },
];

export default function DubaiUaeSection() {
  return (
    <section
      id="serving-dubai-uae"
      className="w-full py-24 px-6 text-white bg-transparent"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14 pb-8 border-b border-white/10">
          <div>
            <p className="text-xs tracking-[0.4em] text-white/40 uppercase mb-4 font-mono font-semibold flex items-center gap-2">
              <Globe2 className="w-3.5 h-3.5" />
              UAE &amp; GCC Dedicated Services
            </p>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tighter leading-none">
              SERVING{" "}
              <span className="bg-gradient-to-r from-white via-neutral-400 to-neutral-600 bg-clip-text text-transparent">
                DUBAI &amp; UAE
              </span>
            </h2>
          </div>

          <p className="text-neutral-300 text-sm md:text-base max-w-xl leading-relaxed">
            Direct freelance engineering for businesses in{" "}
            <strong className="text-white">
              Dubai, Abu Dhabi, Sharjah, and across the UAE
            </strong>
            . Work directly with the developer on Dubai time (GST), pay fixed-fee AED milestone pricing, and reach me anytime on UAE or India WhatsApp.
          </p>
        </div>

        {/* UAE + India Quick Contact Bar */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <div className="rounded-3xl border border-white/15 bg-white/[0.03] p-6 md:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 backdrop-blur-xl">
            <div>
              <p className="text-[11px] font-mono uppercase tracking-widest text-emerald-400 mb-1">
                UAE &amp; Dubai Direct Line
              </p>
              <p className="text-xl font-bold text-white">+971 58 810 3378</p>
              <p className="text-xs text-neutral-400 mt-1 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 shrink-0" />
                Dubai, United Arab Emirates (Abu Dhabi &amp; Sharjah)
              </p>
            </div>
            <div className="flex flex-wrap gap-2 shrink-0">
              <a
                href="tel:+971588103378"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white text-black text-xs font-bold hover:bg-neutral-200 transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                Call UAE
              </a>
              <a
                href="https://wa.me/971588103378"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-emerald-500/40 bg-emerald-500/15 text-emerald-300 text-xs font-bold hover:bg-emerald-500/25 transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                WhatsApp UAE
              </a>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 md:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 backdrop-blur-xl">
            <div>
              <p className="text-[11px] font-mono uppercase tracking-widest text-neutral-400 mb-1">
                India &amp; Kerala Studio
              </p>
              <p className="text-xl font-bold text-white">+91 80862 32426</p>
              <p className="text-xs text-neutral-400 mt-1 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 shrink-0" />
                Manjeri, Malappuram, Kerala 676123, India
              </p>
            </div>
            <div className="flex flex-wrap gap-2 shrink-0">
              <a
                href="tel:+918086232426"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white/10 border border-white/20 text-white text-xs font-bold hover:bg-white/20 transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                Call India
              </a>
              <a
                href="https://wa.me/918086232426"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-emerald-500/40 bg-emerald-500/15 text-emerald-300 text-xs font-bold hover:bg-emerald-500/25 transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                WhatsApp India
              </a>
            </div>
          </div>
        </div>

        {/* Dubai & UAE Pages Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
          {dubaiPages.map((page) => (
            <Link
              key={page.href}
              href={page.href}
              className="group rounded-2xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.06] hover:border-white/25 p-6 flex flex-col justify-between transition-all duration-300"
            >
              <div>
                <h3 className="text-base font-bold text-white mb-2 group-hover:text-neutral-200 transition-colors">
                  {page.title}
                </h3>
                <p className="text-xs text-neutral-400 leading-relaxed mb-4">
                  {page.desc}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest text-white/70 group-hover:text-white">
                Explore <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>

        {/* Kerala Regional Links */}
        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-white/50 mb-1">
              Also Serving Businesses Across Kerala, India
            </p>
            <p className="text-sm text-neutral-300">
              In-person meetings in Malappuram, Manjeri, Kozhikode &amp; Perinthalmanna.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {keralaPages.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-4 py-2 rounded-full border border-white/15 bg-white/5 hover:bg-white hover:text-black text-xs font-medium text-neutral-200 transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
