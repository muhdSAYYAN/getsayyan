"use client";

import React from "react";
import Link from "next/link";
import { MapPin, Phone, Mail, MessageCircle } from "lucide-react";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-white/10 pt-14 pb-10 px-6 text-neutral-400 bg-transparent relative z-20">
      <div className="max-w-7xl mx-auto">
        {/* Top Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-12">
          {/* Left: Brand & Dual Regional Contacts */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <p className="text-white font-bold tracking-widest text-sm uppercase">
                Sayyan
              </p>
              <p className="text-xs text-neutral-400 leading-relaxed max-w-md">
                Freelance React, Next.js &amp; software engineering across Dubai, UAE &amp; Kerala.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* India (Kerala) — Existing details intact */}
              <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4 flex flex-col justify-between gap-3">
                <div className="space-y-1.5">
                  <p className="text-[11px] font-semibold text-white uppercase tracking-wider">
                    India (Kerala)
                  </p>
                  <address className="not-italic text-[11px] text-neutral-400 leading-relaxed">
                    <a
                      href="https://www.google.com/maps/place/Sayyan+%7C+Web+Developer+in+Malappuram/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-1.5 hover:text-white transition-colors"
                    >
                      <MapPin className="w-3 h-3 mt-0.5 shrink-0 text-neutral-500" />
                      <span>
                        Near Kacherippadi Stand, Kacherippadi, Manjeri, Malappuram, Kerala 676123, India
                      </span>
                    </a>
                  </address>
                </div>

                <div className="space-y-2 pt-2 border-t border-white/5">
                  <p className="text-xs font-medium text-white">
                    +91 80862 32426
                  </p>
                  <div className="flex items-center gap-3 text-[11px]">
                    <a
                      href="tel:+918086232426"
                      className="inline-flex items-center gap-1 text-neutral-300 hover:text-white transition-colors"
                    >
                      <Phone className="w-3 h-3" />
                      Call
                    </a>
                    <span className="text-white/15">|</span>
                    <a
                      href="https://wa.me/918086232426"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-emerald-400 hover:text-emerald-300 transition-colors"
                    >
                      <MessageCircle className="w-3 h-3" />
                      WhatsApp
                    </a>
                  </div>
                </div>
              </div>

              {/* Dubai, UAE */}
              <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4 flex flex-col justify-between gap-3">
                <div className="space-y-1.5">
                  <p className="text-[11px] font-semibold text-white uppercase tracking-wider">
                    Dubai, UAE
                  </p>
                  <p className="text-[11px] text-neutral-400 leading-relaxed">
                    Dubai, United Arab Emirates
                  </p>
                  <p className="text-[11px] text-neutral-500 leading-relaxed">
                    Serving Dubai, Abu Dhabi, Sharjah &amp; all UAE
                  </p>
                </div>

                <div className="space-y-2 pt-2 border-t border-white/5">
                  <p className="text-xs font-medium text-white">
                    +971 58 810 3378
                  </p>
                  <div className="flex items-center gap-3 text-[11px]">
                    <a
                      href="tel:+971588103378"
                      className="inline-flex items-center gap-1 text-neutral-300 hover:text-white transition-colors"
                    >
                      <Phone className="w-3 h-3" />
                      Call
                    </a>
                    <span className="text-white/15">|</span>
                    <a
                      href="https://wa.me/971588103378"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-emerald-400 hover:text-emerald-300 transition-colors"
                    >
                      <MessageCircle className="w-3 h-3" />
                      WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <a
              href="mailto:sayyanelayodan@gmail.com"
              className="inline-flex items-center gap-2 text-xs text-neutral-400 hover:text-white transition-colors"
            >
              <Mail className="w-3.5 h-3.5 shrink-0" />
              <span>sayyanelayodan@gmail.com</span>
            </a>
          </div>

          {/* Right: Balanced Navigation Columns */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-8 lg:pt-1">
            {/* Services */}
            <div className="space-y-3">
              <p className="text-[11px] tracking-[0.2em] text-white/70 uppercase font-semibold">
                Services
              </p>
              <nav className="flex flex-col gap-2 text-xs" aria-label="Services">
                <Link href="/services/web-development" className="hover:text-white transition-colors">
                  Web Development
                </Link>
                <Link href="/services/mobile-app-development" className="hover:text-white transition-colors">
                  Mobile Apps
                </Link>
                <Link href="/services/ecommerce-development" className="hover:text-white transition-colors">
                  E-Commerce
                </Link>
                <Link href="/services/warehouse-management-systems" className="hover:text-white transition-colors">
                  Warehouse &amp; POS
                </Link>
                <Link href="/services/academic-projects" className="hover:text-white transition-colors">
                  Academic Projects
                </Link>
              </nav>
            </div>

            {/* Dubai & UAE */}
            <div className="space-y-3">
              <p className="text-[11px] tracking-[0.2em] text-white/70 uppercase font-semibold">
                Dubai &amp; UAE
              </p>
              <nav className="flex flex-col gap-2 text-xs" aria-label="Dubai and UAE locations">
                <Link href="/web-developer-dubai" className="hover:text-white transition-colors">
                  Dubai
                </Link>
                <Link href="/web-developer-uae" className="hover:text-white transition-colors">
                  United Arab Emirates
                </Link>
                <Link href="/web-developer-abu-dhabi" className="hover:text-white transition-colors">
                  Abu Dhabi
                </Link>
                <Link href="/web-developer-sharjah" className="hover:text-white transition-colors">
                  Sharjah
                </Link>
              </nav>
            </div>

            {/* Dubai Solutions */}
            <div className="space-y-3">
              <p className="text-[11px] tracking-[0.2em] text-white/70 uppercase font-semibold">
                UAE Solutions
              </p>
              <nav className="flex flex-col gap-2 text-xs" aria-label="UAE solutions">
                <Link href="/software-developer-dubai" className="hover:text-white transition-colors">
                  Software Dubai
                </Link>
                <Link href="/ecommerce-website-development-dubai" className="hover:text-white transition-colors">
                  E-Commerce Dubai
                </Link>
                <Link href="/react-nextjs-developer-dubai" className="hover:text-white transition-colors">
                  React &amp; Next.js
                </Link>
                <Link href="/mobile-app-developer-dubai" className="hover:text-white transition-colors">
                  Mobile Apps Dubai
                </Link>
                <Link href="/website-development-cost-dubai" className="hover:text-white transition-colors">
                  Dubai Pricing (AED)
                </Link>
              </nav>
            </div>

            {/* Kerala & GCC */}
            <div className="space-y-3">
              <p className="text-[11px] tracking-[0.2em] text-white/70 uppercase font-semibold">
                Kerala &amp; GCC
              </p>
              <nav className="flex flex-col gap-2 text-xs" aria-label="Kerala and GCC">
                <Link href="/web-developer-kerala" className="hover:text-white transition-colors">
                  Web Kerala
                </Link>
                <Link href="/software-developer-kerala" className="hover:text-white transition-colors">
                  Software Kerala
                </Link>
                <Link href="/app-developer-kerala" className="hover:text-white transition-colors">
                  Apps Kerala
                </Link>
                <Link href="/web-developer-malappuram" className="hover:text-white transition-colors">
                  Malappuram
                </Link>
                <Link href="/web-developer-kozhikode" className="hover:text-white transition-colors">
                  Kozhikode
                </Link>
                <Link href="/web-developer-perinthalmanna" className="hover:text-white transition-colors">
                  Perinthalmanna
                </Link>
                <Link href="/web-developer-kochi" className="hover:text-white transition-colors">
                  Kochi
                </Link>
                <Link href="/web-developer-saudi-arabia" className="hover:text-white transition-colors">
                  Saudi Arabia
                </Link>
                <Link href="/hire-web-developer-gcc" className="hover:text-white transition-colors">
                  GCC Remote
                </Link>
              </nav>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-6 text-[11px] uppercase tracking-widest font-mono">
            <Link href="/about" className="hover:text-white transition-colors">
              About
            </Link>
            <Link href="/services" className="hover:text-white transition-colors">
              Services
            </Link>
            <Link href="/case-studies" className="hover:text-white transition-colors">
              Case Studies
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              Contact
            </Link>
          </div>
          <p className="text-xs text-neutral-500 text-center md:text-right">
            &copy; {currentYear} Sayyan Web Solutions. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
