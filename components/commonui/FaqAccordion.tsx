"use client";

import React, { useState } from "react";
import { Plus } from "lucide-react";

export const homeFaqData = [
  {
    id: "01",
    question: "DO YOU WORK WITH DUBAI & UAE CLIENTS?",
    answer:
      "Yes. I actively work with startups, SMEs, and enterprises across Dubai, Abu Dhabi, Sharjah, and the wider UAE. You can contact me directly on UAE WhatsApp/Phone at +971 58 810 3378 or India at +91 80862 32426, and collaborate directly with the developer writing your code—no agency middlemen.",
  },
  {
    id: "02",
    question: "HOW MUCH DOES A WEBSITE COST IN DUBAI (AED)?",
    answer:
      "Projects are billed on a transparent, fixed-fee AED milestone basis. High-converting business websites start from AED 1,500–2,500, custom React/Next.js web applications range from AED 3,500–8,000, and custom e-commerce storefronts or SaaS platforms start from AED 5,000+ depending on features and integrations.",
  },
  {
    id: "03",
    question: "DO YOU OFFER ONLINE MEETINGS IN DUBAI TIME (GST)?",
    answer:
      "Yes. Because India (IST) is only 1.5 hours ahead of UAE/Dubai time (GST), my schedule aligns smoothly with Dubai business hours (9:00 AM – 7:00 PM GST). We conduct regular Google Meet, Zoom, and WhatsApp check-ins at times convenient for your Dubai or Abu Dhabi team.",
  },
  {
    id: "04",
    question: "WHAT IS THE TYPICAL WEBSITE DELIVERY TIME?",
    answer:
      "A custom business website or landing page is delivered in 7 to 14 days. Custom Next.js web portals and e-commerce platforms typically take 3 to 5 weeks, while complex full-stack SaaS, POS, or EMR applications take 4 to 8 weeks with weekly staging demos.",
  },
  {
    id: "05",
    question: "DO YOU ALSO SERVE CLIENTS IN KERALA & INDIA?",
    answer:
      "Yes! My studio is located near Kacherippadi Stand, Manjeri, Malappuram, Kerala 676123, India (+91 80862 32426). In-person meetings are available across Malappuram, Kozhikode (Calicut), and Perinthalmanna, alongside remote collaboration across India.",
  },
  {
    id: "06",
    question: "DO YOU PROVIDE POST-LAUNCH SUPPORT & MAINTENANCE?",
    answer:
      "Yes. I provide ongoing maintenance packages covering security updates, server/CDN monitoring, Core Web Vitals optimization, and new feature development for both UAE and Indian clients.",
  },
];

export default function FaqAccordion() {
  const [openId, setOpenId] = useState<string | null>("01");

  return (
    <section
      id="faq"
      className="w-full max-w-6xl mx-auto px-6 py-20 bg-transparent text-white font-sans"
    >
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-4">
        <div>
          <p className="text-xs tracking-[0.3em] text-white/40 mb-2 uppercase">
            FREQUENTLY ASKED QUESTIONS — DUBAI, UAE &amp; KERALA
          </p>
          <h2 className="text-5xl md:text-6xl font-black tracking-tighter leading-none mb-4">
            COMMON <br />
            <span className="block text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black bg-gradient-to-b from-white via-neutral-500 to-neutral-700 bg-clip-text text-transparent">
              QUESTIONS
            </span>
          </h2>
        </div>
        <p className="text-xs tracking-widest text-white/50 max-w-[240px] md:text-right uppercase">
          Clear answers on AED pricing, Dubai time meetings, timelines &amp; Kerala studio support.
        </p>
      </div>

      {/* Accordion List */}
      <div className="border-t border-white/10">
        {homeFaqData.map((item) => (
          <div key={item.id} className="border-b border-white/10">
            <button
              type="button"
              onClick={() => setOpenId(openId === item.id ? null : item.id)}
              aria-expanded={openId === item.id}
              className="w-full py-8 flex justify-between items-center group transition-colors hover:text-white/70"
            >
              <div className="flex items-center gap-6 md:gap-16">
                <span className="text-xs font-medium text-white/30 shrink-0">
                  {item.id}
                </span>
                <span className="text-base md:text-2xl font-bold text-left uppercase tracking-tight">
                  {item.question}
                </span>
              </div>

              <div
                className={`transition-transform duration-300 shrink-0 ml-4 ${
                  openId === item.id ? "rotate-45" : "rotate-0"
                }`}
              >
                <Plus className="w-6 h-6 stroke-[1.5px]" />
              </div>
            </button>

            <div
              className={`grid transition-all duration-300 ease-in-out ${
                openId === item.id
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="pb-8 ml-10 md:ml-24 max-w-3xl text-white/70 text-base md:text-lg leading-relaxed">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
