import type { Metadata } from "next";
import Header from "@/components/commonui/Header";
import { Navbar } from "@/components/commonui/Navbar";
import { Suspense } from "react";
import { About } from "@/components/commonui/About";
import ContactSection from "@/components/commonui/ContactSection";
import WorksSection from "@/components/commonui/WorksSection";
import Services from "@/components/commonui/Services";
import Testimonials from "@/components/commonui/Testimonials";
import DubaiUaeSection from "@/components/commonui/DubaiUaeSection";
import FaqAccordion from "@/components/commonui/FaqAccordion";
import { Footer } from "@/components/commonui/Footer";

export const metadata: Metadata = {
  title: {
    absolute: "Freelance Web, Software & App Developer in Kerala & Dubai | Sayyan",
  },
  description:
    "Hire a freelance web, software & app developer in Kerala & Dubai. React, Next.js, Node.js & mobile apps. UAE: +971 58 810 3378 | India: +91 80862 32426.",
  alternates: {
    canonical: "https://getsayyan.com",
    languages: {
      "en-IN": "https://getsayyan.com",
      "en-AE": "https://getsayyan.com/web-developer-dubai",
      "x-default": "https://getsayyan.com",
    },
  },
};

const homeSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://getsayyan.com" },
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://getsayyan.com/#website",
      url: "https://getsayyan.com",
      name: "Sayyan – Freelance Web Developer in Dubai & Kerala",
      description:
        "Freelance web developer in Dubai, UAE & Kerala (Malappuram, Kozhikode, Perinthalmanna) specializing in React, Next.js, e-commerce, and custom web applications.",
      publisher: {
        "@type": "ProfessionalService",
        "@id": "https://getsayyan.com/#business",
        name: "Sayyan Web Solutions",
      },
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: "https://getsayyan.com/?q={search_term_string}",
        },
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "FAQPage",
      "@id": "https://getsayyan.com/#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "Do you work with Dubai & UAE clients?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Sayyan actively works with startups, SMEs, and enterprises across Dubai, Abu Dhabi, Sharjah, and the wider UAE. You can contact him directly on UAE WhatsApp/Phone at +971 58 810 3378 or India at +91 80862 32426, and collaborate directly with the developer writing your code.",
          },
        },
        {
          "@type": "Question",
          name: "How much does a website cost in Dubai (AED)?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Projects are billed on a transparent, fixed-fee AED milestone basis. High-converting business websites start from AED 1,500–2,500, custom React/Next.js web applications range from AED 3,500–8,000, and custom e-commerce storefronts or SaaS platforms start from AED 5,000+ depending on features and integrations.",
          },
        },
        {
          "@type": "Question",
          name: "Do you offer online meetings in Dubai time (GST)?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Because India (IST) is only 1.5 hours ahead of UAE/Dubai time (GST), my schedule aligns smoothly with Dubai business hours (9:00 AM – 7:00 PM GST). Regular Google Meet, Zoom, and WhatsApp check-ins are scheduled in Dubai time.",
          },
        },
        {
          "@type": "Question",
          name: "What is the typical website delivery time?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "A custom business website or landing page is delivered in 7 to 14 days. Custom Next.js web portals and e-commerce platforms typically take 3 to 5 weeks, while complex full-stack SaaS, POS, or EMR applications take 4 to 8 weeks with weekly staging demos.",
          },
        },
        {
          "@type": "Question",
          name: "Do you also serve clients in Kerala & India?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Sayyan's studio is located near Kacherippadi Stand, Manjeri, Malappuram, Kerala 676123, India (+91 80862 32426). In-person meetings are available across Malappuram, Kozhikode (Calicut), and Perinthalmanna, alongside remote collaboration across India.",
          },
        },
        {
          "@type": "Question",
          name: "Do you provide post-launch support & maintenance?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Ongoing maintenance packages cover security updates, server/CDN monitoring, Core Web Vitals optimization, and new feature development for both UAE and Indian clients.",
          },
        },
      ],
    },
  ],
};

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col justify-between overflow-x-hidden bg-transparent text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchema) }}
      />
      <Navbar />
      <main className="flex-grow">
        <Header />
        {/* <About /> */}
        <Services />
        <WorksSection />
        <DubaiUaeSection />
        <Testimonials />
        <FaqAccordion />
        <Suspense fallback={<div className="py-20 text-center text-white/20">Loading contact form...</div>}>
          <ContactSection />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
