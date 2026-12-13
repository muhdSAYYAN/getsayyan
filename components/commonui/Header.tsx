"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { usePathname, useRouter } from "next/navigation";
import { Phone, MessageCircle, ArrowRight, Code2, Sparkles, MapPin } from "lucide-react";

const Header = () => {
  const container = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const router = useRouter();

  useGSAP(
    () => {
      if (container.current) {
        gsap.fromTo(
          container.current.children,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            stagger: 0.12,
            ease: "power4.out",
            delay: 0.15,
          },
        );
      }
    },
    { scope: container },
  );

  const scrollToSection = (sectionId: string) => {
    if (pathname !== "/") {
      router.push(`/#${sectionId}`);
    } else {
      const element = document.getElementById(sectionId);
      element?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      id="header"
      className="w-full min-h-screen flex flex-col justify-center px-6 pt-28 md:pt-32 pb-14 relative"
    >
      {/* 100% Satisfaction Badge (Left Side) */}
      <div className="hidden xl:flex absolute left-6 top-1/2 -translate-y-1/2 flex-col items-center gap-6 opacity-35 hover:opacity-100 transition-opacity duration-500 z-20">
        <div className="w-[1px] h-20 bg-gradient-to-b from-transparent to-white/40"></div>
        <div className="[writing-mode:vertical-lr] rotate-180 tracking-[0.4em] text-[10px] font-bold uppercase text-white/90">
          Crafted With Precision
        </div>
        <div className="w-[1px] h-20 bg-gradient-to-t from-transparent to-white/40"></div>
      </div>

      <div
        ref={container}
        className="max-w-7xl mx-auto w-full z-10 space-y-12"
      >
        {/* Main Hero + About Overview Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT: Main Brand Headline & Engineering Pitch (for both Hiring Teams & Clients) */}
          <div className="lg:col-span-7 xl:col-span-8 flex flex-col items-start text-left space-y-7">
            {/* Availability Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md shadow-inner">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              <span className="text-[10px] md:text-xs font-medium uppercase tracking-[0.18em] text-neutral-300">
                Open to Engineering Roles &amp; Product Collaborations
              </span>
            </div>

            <p className="text-xs md:text-sm tracking-[0.28em] text-neutral-400 uppercase font-mono">
              Muhammed Sayyan E &bull; Full-Stack Software Engineer
            </p>

            {/* Main H1 */}
            <h1 className="font-bold leading-[1.06] tracking-tighter">
              <span className="block text-white text-4xl sm:text-6xl md:text-7xl">
                Your Vision. Our Code.
              </span>
              <span className="block text-4xl sm:text-6xl md:text-7xl bg-gradient-to-r from-white via-neutral-300 to-neutral-600 bg-clip-text text-transparent pb-2 mt-2">
                Exceptional Digital Experiences.
              </span>
            </h1>

            {/* First Overview (appeals to both Hiring Teams & Clients) */}
            <p className="max-w-2xl text-neutral-300 text-base md:text-lg leading-relaxed">
              I&apos;m <strong className="text-white">Muhammed Sayyan E</strong>, a front-end focused full-stack developer with{" "}
              <strong className="text-white">3+ years of production experience</strong> building scalable web applications, enterprise portals, and digital products using{" "}
              <strong className="text-white">React, Next.js, TypeScript, and Node.js</strong> across the UAE and India.
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                onClick={() => scrollToSection("works")}
                className="group relative px-8 py-4 overflow-hidden rounded-full bg-white text-black font-bold text-xs uppercase tracking-widest transition-all hover:bg-neutral-200 shadow-[0_0_30px_rgba(255,255,255,0.15)]"
              >
                Explore Case Studies ↓
              </button>

              <button
                onClick={() => scrollToSection("contact")}
                className="px-8 py-4 rounded-full border border-white/20 bg-white/10 backdrop-blur-xl text-white font-semibold text-xs uppercase tracking-widest transition-all hover:border-white/40 hover:bg-white/20"
              >
                → Get In Touch
              </button>

              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-6 py-4 rounded-full border border-white/10 bg-white/[0.03] text-neutral-300 font-mono text-xs uppercase tracking-widest hover:bg-white/10 hover:text-white transition-all"
              >
                Experience &amp; Bio
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* RIGHT: Compact Personal Overview Card (Hero + About Combo) */}
          <div className="lg:col-span-5 xl:col-span-4">
            <div className="rounded-3xl border border-white/15 bg-white/[0.03] backdrop-blur-2xl p-5 shadow-[0_25px_60px_rgba(0,0,0,0.65)] space-y-5">
              {/* Profile Header */}
              <div className="flex items-center gap-4">
                <div className="relative w-20 h-20 rounded-2xl overflow-hidden border border-white/15 shrink-0 bg-neutral-900">
                  <Image
                    src="/images/sayyan-profile-pic.webp"
                    alt="Muhammed Sayyan E – Full-Stack Software Engineer"
                    fill
                    unoptimized
                    priority
                    className="object-cover object-top"
                  />
                </div>
                <div className="text-left">
                  <h2 className="text-base font-bold text-white tracking-tight">
                    Muhammed Sayyan E
                  </h2>
                  <p className="text-xs font-mono text-emerald-400 mt-0.5">
                    Front-End &amp; Full-Stack Engineer
                  </p>
                  <p className="text-[11px] text-neutral-400 mt-1 flex items-center gap-1">
                    <MapPin className="w-3 h-3 shrink-0" />
                    Dubai, UAE &bull; Kerala, India
                  </p>
                </div>
              </div>

              {/* Engineering Highlights */}
              <div className="grid grid-cols-3 gap-2 pt-3 border-t border-white/10 text-center">
                <div className="rounded-xl bg-white/[0.03] border border-white/5 p-2.5">
                  <p className="text-lg font-black text-white">3+</p>
                  <p className="text-[10px] font-mono uppercase text-neutral-400">Years Exp</p>
                </div>
                <div className="rounded-xl bg-white/[0.03] border border-white/5 p-2.5">
                  <p className="text-lg font-black text-white">30%</p>
                  <p className="text-[10px] font-mono uppercase text-neutral-400">Faster UI</p>
                </div>
                <div className="rounded-xl bg-white/[0.03] border border-white/5 p-2.5">
                  <p className="text-lg font-black text-white">5.0★</p>
                  <p className="text-[10px] font-mono uppercase text-neutral-400">Reviews</p>
                </div>
              </div>

              {/* Core Stack */}
              <div className="space-y-2 text-left">
                <p className="text-[10px] font-mono uppercase tracking-widest text-white/40 flex items-center gap-1.5">
                  <Code2 className="w-3.5 h-3.5" />
                  Core Engineering Stack
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {["React.js", "Next.js", "TypeScript", "Node.js", "PostgreSQL", "MongoDB", "Tailwind CSS"].map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-full border border-white/10 bg-white/[0.04] text-[11px] font-mono text-neutral-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Quick Summary Note */}
              <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-3.5 text-left flex items-start gap-2.5">
                <Sparkles className="w-4 h-4 text-slate-300 shrink-0 mt-0.5" />
                <p className="text-xs text-neutral-300 leading-relaxed">
                  Shipped production platforms across healthcare EMR, retail POS, luxury e-commerce, and GCC engineering systems.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Dual Contact Strip: UAE (Dubai) & India (Kerala) side by side */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-white/10">
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-xl px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-mono uppercase tracking-wider text-neutral-400">
              UAE (Dubai):{" "}
              <strong className="text-white">+971 58 810 3378</strong>
            </span>
            <div className="flex items-center gap-2">
              <a
                href="tel:+971588103378"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white text-black text-[11px] font-bold hover:bg-neutral-200 transition-colors"
              >
                <Phone className="w-3 h-3" />
                Call UAE
              </a>
              <a
                href="https://wa.me/971588103378"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/15 text-emerald-300 text-[11px] font-bold hover:bg-emerald-500/25 transition-colors"
              >
                <MessageCircle className="w-3 h-3" />
                WhatsApp UAE
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-xl px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-mono uppercase tracking-wider text-neutral-400">
              India (Kerala):{" "}
              <strong className="text-white">+91 80862 32426</strong>
            </span>
            <div className="flex items-center gap-2">
              <a
                href="tel:+918086232426"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-white text-[11px] font-bold hover:bg-white/20 transition-colors"
              >
                <Phone className="w-3 h-3" />
                Call India
              </a>
              <a
                href="https://wa.me/918086232426"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/15 text-emerald-300 text-[11px] font-bold hover:bg-emerald-500/25 transition-colors"
              >
                <MessageCircle className="w-3 h-3" />
                WhatsApp India
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
