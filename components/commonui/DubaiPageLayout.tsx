import Link from "next/link";
import Image from "next/image";
import { Navbar } from "@/components/commonui/Navbar";
import { Footer } from "@/components/commonui/Footer";
import DualContactCta from "@/components/commonui/DualContactCta";
import { CheckCircle2, ArrowRight, Phone, MessageCircle } from "lucide-react";
import type { FaqItem } from "@/lib/dubaiSchema";

export interface ServiceItem {
  title: string;
  desc: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  desc: string;
}

export interface PricingTier {
  name: string;
  price: string;
  timeline: string;
  features: string[];
}

export interface DubaiPageContent {
  breadcrumb: string;
  h1Highlight: string;
  h1Prefix: string;
  introParagraphs: string[];
  whyHeading: string;
  whyPoints: string[];
  servicesHeading: string;
  services: ServiceItem[];
  deepDiveHeading: string;
  deepDiveParagraphs: string[];
  processHeading: string;
  processSteps: ProcessStep[];
  pricingHeading: string;
  pricingNote: string;
  pricingTiers: PricingTier[];
  faqHeading: string;
  faqs: FaqItem[];
  ctaPrimaryLabel: string;
  relatedLinks: { href: string; label: string }[];
  schema: Record<string, unknown>;
}

const featuredCaseStudies = [
  {
    slug: "qint-group",
    title: "QINT Group KSA – Engineering & Handover Platform",
    desc: "Built with Next.js, TypeScript, and GSAP for an independent GCC engineering consultancy handling MEP testing, HVAC commissioning, and building handovers.",
    img: "/images/quint.jpeg",
    alt: "QINT Group GCC engineering and MEP handover platform built by Sayyan",
  },
  {
    slug: "swa-diamonds",
    title: "SWA Diamonds – Luxury Jewelry E-Commerce",
    desc: "High-converting Next.js storefront engineered for luxury retail shoppers across the UAE, GCC, and India with instant catalog browsing.",
    img: "/images/swa-diamonds-ecommerce-nextjs.png",
    alt: "SWA Diamonds luxury e-commerce website built with Next.js and React",
  },
  {
    slug: "vazhayil-natural",
    title: "Vazhayil Natural – Eco-Tech Web Storefront",
    desc: "Fast, WebP-optimized Next.js platform featuring interactive product workflows and instant WhatsApp direct order routing.",
    img: "/images/vazhayilnatural-eco-platform-nextjs.webp",
    alt: "Vazhayil Natural eco-tech web application built with Next.js and Tailwind CSS",
  },
];

export default function DubaiPageLayout({ content }: { content: DubaiPageContent }) {
  return (
    <div className="relative min-h-screen flex flex-col justify-between overflow-x-hidden text-white pt-32 bg-transparent">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(content.schema) }}
      />
      <Navbar />

      <main className="max-w-5xl mx-auto px-6 py-12 flex-grow w-full space-y-16">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs tracking-widest text-white/40 uppercase">
          <Link href="/" className="hover:text-white transition-colors">Home</Link>
          <span>/</span>
          <span className="text-white/80">{content.breadcrumb}</span>
        </nav>

        {/* Hero / H1 */}
        <section className="space-y-6">
          <p className="text-xs font-mono uppercase tracking-[0.3em] text-emerald-400">
            Dubai, United Arab Emirates &bull; +971 58 810 3378
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tighter leading-none">
            {content.h1Prefix}{" "}
            <span className="bg-gradient-to-r from-white via-neutral-300 to-neutral-500 bg-clip-text text-transparent">
              {content.h1Highlight}
            </span>
          </h1>

          <div className="space-y-4">
            {content.introParagraphs.map((para, i) => (
              <p key={i} className="text-lg md:text-xl text-neutral-300 leading-relaxed">
                {para}
              </p>
            ))}
          </div>

          {/* Primary UAE WhatsApp/Call Bar */}
          <div className="pt-4 flex flex-wrap items-center gap-3">
            <a
              href="https://wa.me/971588103378"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-black font-bold text-xs uppercase tracking-widest hover:bg-neutral-200 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp UAE: +971 58 810 3378
            </a>
            <a
              href="tel:+971588103378"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/25 bg-white/10 text-white font-bold text-xs uppercase tracking-widest hover:bg-white/20 transition-colors"
            >
              <Phone className="w-4 h-4" />
              Call UAE
            </a>
            <a
              href="https://wa.me/918086232426"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-white/15 bg-white/[0.03] text-neutral-300 font-mono text-xs hover:text-white transition-colors"
            >
              India (Kerala): +91 80862 32426
            </a>
          </div>
        </section>

        {/* Why Choose Section */}
        <section className="bg-white/[0.02] border border-white/10 rounded-3xl p-8 md:p-12 backdrop-blur-xl">
          <h2 className="text-2xl md:text-3xl font-bold mb-6">{content.whyHeading}</h2>
          <ul className="space-y-4 text-neutral-300 text-base md:text-lg">
            {content.whyPoints.map((point, idx) => (
              <li key={idx} className="flex items-start gap-4">
                <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0 mt-0.5" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Services Section */}
        <section className="space-y-8">
          <h2 className="text-2xl md:text-3xl font-bold">{content.servicesHeading}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {content.services.map((srv) => (
              <div
                key={srv.title}
                className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 space-y-2"
              >
                <h3 className="text-lg font-bold text-white">{srv.title}</h3>
                <p className="text-sm text-neutral-400 leading-relaxed">{srv.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Deep Dive Narrative */}
        <section className="space-y-4 border-l-2 border-white/20 pl-6">
          <h2 className="text-2xl md:text-3xl font-bold">{content.deepDiveHeading}</h2>
          {content.deepDiveParagraphs.map((para, i) => (
            <p key={i} className="text-neutral-300 text-base md:text-lg leading-relaxed">
              {para}
            </p>
          ))}
        </section>

        {/* Development Process */}
        <section className="space-y-8">
          <h2 className="text-2xl md:text-3xl font-bold">{content.processHeading}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {content.processSteps.map((step) => (
              <div
                key={step.step}
                className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 space-y-3"
              >
                <span className="text-xs font-mono text-emerald-400 uppercase tracking-widest">
                  {step.step}
                </span>
                <h3 className="text-base font-bold text-white">{step.title}</h3>
                <p className="text-xs text-neutral-400 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* AED Pricing Packages */}
        <section className="space-y-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold mb-2">{content.pricingHeading}</h2>
            <p className="text-sm text-neutral-400">{content.pricingNote}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {content.pricingTiers.map((tier) => (
              <div
                key={tier.name}
                className="rounded-3xl border border-white/15 bg-white/[0.03] p-6 flex flex-col justify-between gap-6"
              >
                <div className="space-y-3">
                  <p className="text-xs font-mono uppercase tracking-widest text-neutral-400">
                    {tier.timeline}
                  </p>
                  <h3 className="text-xl font-bold text-white">{tier.name}</h3>
                  <p className="text-2xl font-black text-emerald-400">{tier.price}</p>
                  <ul className="space-y-2 pt-3 border-t border-white/10">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2 text-xs text-neutral-300">
                        <CheckCircle2 className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <a
                  href={`https://wa.me/971588103378?text=${encodeURIComponent(
                    `Hi Sayyan, I'm interested in the ${tier.name} (${tier.price}) package.`,
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-white/10 hover:bg-white hover:text-black text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  Request Quote on WhatsApp <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* Featured Case Studies */}
        <section className="space-y-8">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-2xl md:text-3xl font-bold">Recent Case Studies &amp; Production Work</h2>
            <Link
              href="/case-studies"
              className="text-xs font-mono uppercase tracking-widest text-white/70 hover:text-white inline-flex items-center gap-1"
            >
              View All <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredCaseStudies.map((cs) => (
              <Link
                key={cs.slug}
                href={`/case-studies/${cs.slug}`}
                className="group rounded-2xl border border-white/10 bg-white/[0.02] overflow-hidden hover:border-white/25 transition-all flex flex-col"
              >
                <div className="relative aspect-[16/10] w-full bg-neutral-900 overflow-hidden">
                  <Image
                    src={cs.img}
                    alt={cs.alt}
                    fill
                    unoptimized
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5 space-y-2 flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-white mb-1">{cs.title}</h3>
                    <p className="text-xs text-neutral-400 leading-relaxed">{cs.desc}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono uppercase tracking-widest text-white/70 pt-3">
                    Read Case Study <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Visible FAQ */}
        <section className="space-y-6">
          <h2 className="text-2xl md:text-3xl font-bold">{content.faqHeading}</h2>
          <div className="space-y-4">
            {content.faqs.map((faq) => (
              <div
                key={faq.q}
                className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 space-y-2"
              >
                <h3 className="text-base font-bold text-white">{faq.q}</h3>
                <p className="text-sm text-neutral-300 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Internal Links */}
        <section className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 space-y-4">
          <h2 className="text-lg font-bold">Explore Related Services Across Dubai, UAE &amp; Kerala</h2>
          <div className="flex flex-wrap gap-2.5">
            {content.relatedLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-2 rounded-full border border-white/15 bg-white/5 hover:bg-white hover:text-black text-xs font-medium text-neutral-200 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </section>

        {/* Dual Contact CTA (UAE Primary, India Secondary) */}
        <DualContactCta
          variant="uae-primary"
          primaryLabel={content.ctaPrimaryLabel}
          secondaryLinkHref="/case-studies"
          secondaryLinkLabel="Explore Case Studies"
        />
      </main>

      <Footer />
    </div>
  );
}
