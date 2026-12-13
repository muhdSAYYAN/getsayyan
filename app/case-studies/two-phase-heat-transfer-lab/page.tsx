import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Navbar } from "@/components/commonui/Navbar";
import { Footer } from "@/components/commonui/Footer";
import CaseStudyRelatedServices from "@/components/commonui/CaseStudyRelatedServices";
import { CheckCircle2, ArrowRight, ExternalLink } from "lucide-react";

export const metadata: Metadata = {
  title: "Two-Phase Heat Transfer Lab (NIT Calicut) Case Study",
  description:
    "How Sayyan built the Two-Phase Heat Transfer Research Laboratory web platform for Dr. Sujith Kumar C.S. at NIT Calicut using Next.js, TypeScript, and Tailwind CSS.",
  alternates: { canonical: "https://getsayyan.com/case-studies/two-phase-heat-transfer-lab" },
  openGraph: {
    title: "Two-Phase Heat Transfer Research Lab — NIT Calicut Case Study",
    description:
      "Academic research laboratory platform for Dr. Sujith Kumar C.S. at NIT Calicut featuring citation impact metrics, sponsored R&D databases, and lab setup showcases.",
    url: "https://getsayyan.com/case-studies/two-phase-heat-transfer-lab",
    siteName: "Sayyan – Freelance Developer",
    locale: "en_IN",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "Two-Phase Heat Transfer Lab (NIT Calicut) Case Study — Sayyan",
    description:
      "Academic research web platform built with Next.js, TypeScript, and Tailwind CSS for NIT Calicut.",
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://getsayyan.com" },
        { "@type": "ListItem", position: 2, name: "Case Studies", item: "https://getsayyan.com/case-studies" },
        {
          "@type": "ListItem",
          position: 3,
          name: "Two-Phase Heat Transfer Lab (NIT Calicut)",
          item: "https://getsayyan.com/case-studies/two-phase-heat-transfer-lab",
        },
      ],
    },
    {
      "@type": "TechArticle",
      headline: "Two-Phase Heat Transfer Research Laboratory — NIT Calicut Case Study",
      description:
        "Case study of the official web platform for the Two-Phase Heat Transfer Research Laboratory led by Dr. Sujith Kumar C.S. at NIT Calicut, built with Next.js, TypeScript, and Tailwind CSS.",
      image: "https://getsayyan.com/images/sujithkumarcs.jpg",
      author: {
        "@type": "Person",
        name: "Muhammed Sayyan E",
        url: "https://getsayyan.com",
      },
      publisher: {
        "@type": "ProfessionalService",
        name: "Sayyan Web Solutions",
        url: "https://getsayyan.com",
      },
    },
  ],
};

export default function TwoPhaseHeatTransferCaseStudy() {
  return (
    <div className="relative min-h-screen flex flex-col justify-between overflow-x-hidden text-white pt-32 bg-transparent">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <Navbar />

      <main className="max-w-4xl mx-auto px-6 py-12 flex-grow w-full">
        <div className="flex items-center gap-2 text-xs tracking-widest text-white/40 uppercase mb-8 font-mono">
          <Link href="/case-studies" className="hover:text-white transition-colors">Case Studies</Link>
          <span>/</span>
          <span className="text-white/80">Two-Phase Heat Transfer Lab</span>
        </div>

        <h1 className="text-4xl md:text-6xl font-black tracking-tighter mb-4 leading-tight">
          TWO-PHASE HEAT TRANSFER LAB | NIT CALICUT
        </h1>

        <p className="text-xl text-neutral-300 leading-relaxed mb-8">
          The official academic research portal engineered for the Two-Phase Heat Transfer Research Laboratory under the direction of{" "}
          <strong className="text-white">Dr. Sujith Kumar C.S.</strong> (Associate Professor, Department of Mechanical Engineering, NIT Calicut)—showcasing scientific impact, 5 core research domains, ISRO/SPARC/ANRF/DST-funded projects, experimental lab rigs, publications, and team alumni.
        </p>

        <div className="flex flex-wrap items-center gap-4 mb-12">
          <div className="flex flex-wrap gap-2">
            {["Next.js", "TypeScript", "Tailwind CSS", "React", "Responsive UI", "Academic SEO"].map((tool) => (
              <span key={tool} className="px-4 py-2 rounded-full border border-white/10 bg-white/5 text-xs text-white/70 font-mono">
                {tool}
              </span>
            ))}
          </div>

          <a
            href="https://sujithkumarcs.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-mono text-neutral-300 hover:text-white transition-all bg-transparent border border-white/20 hover:border-white/50 hover:bg-white/5 px-4 py-2 rounded-full"
          >
            <span>LIVE WEBSITE: sujithkumarcs.com</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-white/10 mb-16 shadow-2xl">
          <Image
            src="/images/sujithkumarcs.jpg"
            alt="Two-Phase Heat Transfer Research Laboratory web application for Dr. Sujith Kumar C.S. at NIT Calicut"
            fill
            unoptimized
            className="object-cover"
          />
        </div>

        <div className="space-y-12 text-neutral-300 text-lg leading-relaxed">
          <div>
            <h2 className="text-2xl font-bold text-white mb-4">Project Overview</h2>
            <p>
              Dr. Sujith Kumar C.S. leads cutting-edge research in boiling, evaporation, surface engineering, and solar desalination at the{" "}
              <strong className="text-white">National Institute of Technology Calicut (NIT Calicut)</strong>. The objective was to replace static academic profile pages with a flagship digital research portal capable of presenting complex thermal engineering research, grant portfolios, experimental laboratory setups, and peer-reviewed publications cleanly for funding agencies, international collaborators (Imperial College London, National Taiwan University), and prospective Ph.D., M.Tech, and B.Tech scholars.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white mb-4">Key Features &amp; Implementation Highlights</h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-4">
                <CheckCircle2 className="w-6 h-6 text-blue-400 shrink-0 mt-1" />
                <span>
                  <strong className="text-white">Research &amp; Citation Impact Dashboard:</strong> Engineered a clean metrics card highlighting live academic impact—1,281+ citations, 41 peer-reviewed journal articles (29 Q1), H-Index of 19, 7 sponsored projects, and 5 granted patents.
                </span>
              </li>
              <li className="flex items-start gap-4">
                <CheckCircle2 className="w-6 h-6 text-blue-400 shrink-0 mt-1" />
                <span>
                  <strong className="text-white">5 Core Research Domains Explorer:</strong> Built structured domain navigation covering Pool Boiling Enhancement, Electric-Field-Assisted Boiling, Flow Boiling &amp; Electronics Cooling, Thermal Crises / Quenching / Leidenfrost Suppression, and Solar Thermal Systems &amp; Desalination.
                </span>
              </li>
              <li className="flex items-start gap-4">
                <CheckCircle2 className="w-6 h-6 text-blue-400 shrink-0 mt-1" />
                <span>
                  <strong className="text-white">Interactive Sponsored R&amp;D &amp; Grants Database:</strong> Implemented filterable tables (All, Ongoing, Completed) with expandable project outcomes showcasing grants from ISRO, SPARC (Ministry of Education), ANRF (SERB), DST, and DoECC Kerala.
                </span>
              </li>
              <li className="flex items-start gap-4">
                <CheckCircle2 className="w-6 h-6 text-blue-400 shrink-0 mt-1" />
                <span>
                  <strong className="text-white">Laboratory Setups, Instruments &amp; Event Gallery:</strong> Created filterable directories for custom boiling/quenching/desalination rigs and characterization instruments, paired with a workshop carousel (e.g., SPARC Workshop) and scrolling Latest News ticker.
                </span>
              </li>
              <li className="flex items-start gap-4">
                <CheckCircle2 className="w-6 h-6 text-blue-400 shrink-0 mt-1" />
                <span>
                  <strong className="text-white">People, Publications &amp; Academic SEO:</strong> Structured dedicated routes for Research, People (scholars &amp; alumni), Publications, Gallery, and Contact—built with Next.js App Router, TypeScript, rich scientific metadata, and mobile-first responsiveness.
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white mb-4">Technical Architecture &amp; Impact</h2>
            <p>
              Built on Next.js App Router with TypeScript and Tailwind CSS, the platform delivers instant client-side transitions, crisp dark/light visual hierarchy suited for academic credibility, and comprehensive technical SEO metadata targeting thermal sciences and NIT Calicut research keywords. Prospective scholars and granting bodies can inspect equipment, funding history, and publication outputs effortlessly from desktop or mobile.
            </p>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 text-center flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="https://sujithkumarcs.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 border border-white/20 bg-transparent text-neutral-300 hover:text-white hover:border-white/50 hover:bg-white/5 font-bold uppercase tracking-widest text-xs rounded-full transition-all"
          >
            Visit Live Site sujithkumarcs.com <ExternalLink className="w-4 h-4" />
          </a>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-black font-bold uppercase tracking-widest text-xs rounded-full hover:bg-neutral-200 transition-all shadow-[0_0_30px_rgba(255,255,255,0.15)]"
          >
            Build a Research or Institutional Portal <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <CaseStudyRelatedServices />
      </main>

      <Footer />
    </div>
  );
}
