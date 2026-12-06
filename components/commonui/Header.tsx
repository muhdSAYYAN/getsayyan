"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { usePathname, useRouter } from "next/navigation";
import { Phone, MessageCircle } from "lucide-react";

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
            duration: 1,
            stagger: 0.15,
            ease: "power4.out",
            delay: 0.2,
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
      className="w-full min-h-screen flex flex-col items-center justify-center text-center px-6 pt-28 md:pt-32 pb-10 relative"
    >
      {/* 100% Satisfaction Badge (Left Side) */}
      <div className="hidden xl:flex absolute left-8 top-1/2 -translate-y-1/2 flex-col items-center gap-6 opacity-40 hover:opacity-100 transition-opacity duration-500 z-20">
        <div className="w-[1px] h-24 bg-gradient-to-b from-transparent to-white/40"></div>
        <div className="[writing-mode:vertical-lr] rotate-180 tracking-[0.4em] text-[10px] font-bold uppercase text-white/90">
          100% Satisfaction Guaranteed
        </div>
        <div className="w-[1px] h-24 bg-gradient-to-t from-transparent to-white/40"></div>
      </div>

      <div
        ref={container}
        className="flex flex-col items-center max-w-5xl z-10"
      >
        {/* Availability Badge */}
        <div className="mb-8 flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md shadow-inner">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
          <span className="text-[10px] md:text-xs font-medium uppercase tracking-[0.2em] text-neutral-300">
            Currently accepting new projects in UAE &amp; India
          </span>
        </div>

        <p className="text-xs md:text-sm tracking-[0.3em] text-neutral-400 mb-6 uppercase font-mono">
          React &bull; Next.js &bull; Full-Stack Software Engineering
        </p>

        <h1 className="font-bold leading-[1.08] tracking-tighter">
          <span className="block text-white text-4xl sm:text-6xl md:text-7xl lg:text-8xl">
            Freelance Web Developer
          </span>
          <span className="block text-4xl sm:text-6xl md:text-7xl lg:text-8xl bg-gradient-to-r from-white via-neutral-300 to-neutral-600 bg-clip-text text-transparent pb-2 mt-2">
            in Dubai &amp; Kerala
          </span>
        </h1>

        <p className="mt-8 max-w-2xl text-neutral-300 text-base md:text-lg leading-relaxed mx-auto">
          Custom websites, e-commerce platforms, and React / Next.js web apps
          built for businesses across{" "}
          <strong className="text-white">
            Dubai, Abu Dhabi, Sharjah, UAE and Kerala
          </strong>{" "}
          (Malappuram, Kozhikode &amp; Perinthalmanna). No templates, just pure
          custom engineering.
        </p>

        {/* Primary & Secondary Action Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row gap-5">
          <button
            onClick={() => scrollToSection("contact")}
            className="group relative px-10 py-4 overflow-hidden rounded-full border border-white/20 bg-white/10 backdrop-blur-xl transition-all hover:border-white/40 hover:bg-white/20"
          >
            <span className="relative z-10 text-white font-semibold tracking-wide">
              → Let&apos;s Talk About Your Project
            </span>
            <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent group-hover:translate-x-full transition-transform duration-700 ease-in-out" />
          </button>

          <button
            onClick={() => scrollToSection("works")}
            className="px-10 py-4 rounded-full border border-white/5 bg-white/[0.03] backdrop-blur-sm text-neutral-300 font-medium transition-all hover:bg-white/10 hover:text-white"
          >
            See My Work ↓
          </button>
        </div>

        {/* Dual Contact Display: UAE (Dubai) & India (Kerala) side by side */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-3xl">
          <div className="rounded-2xl border border-white/15 bg-white/[0.03] backdrop-blur-xl p-4 flex flex-col items-center sm:items-start gap-2.5 text-left">
            <span className="text-xs font-mono uppercase tracking-wider text-neutral-400">
              UAE (Dubai):{" "}
              <strong className="text-white">+971 58 810 3378</strong>
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <a
                href="tel:+971588103378"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-black text-xs font-bold hover:bg-neutral-200 transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                Call UAE
              </a>
              <a
                href="https://wa.me/971588103378"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/15 text-emerald-300 text-xs font-bold hover:bg-emerald-500/25 transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                WhatsApp UAE
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-white/15 bg-white/[0.03] backdrop-blur-xl p-4 flex flex-col items-center sm:items-start gap-2.5 text-left">
            <span className="text-xs font-mono uppercase tracking-wider text-neutral-400">
              India (Kerala):{" "}
              <strong className="text-white">+91 80862 32426</strong>
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <a
                href="tel:+918086232426"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-white text-xs font-bold hover:bg-white/20 transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                Call India
              </a>
              <a
                href="https://wa.me/918086232426"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/15 text-emerald-300 text-xs font-bold hover:bg-emerald-500/25 transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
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
