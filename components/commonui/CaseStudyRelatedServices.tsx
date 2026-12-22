import Link from "next/link";

const regionalLinks = [
  { href: "/web-developer-dubai", label: "Freelance Web Developer in Dubai" },
  { href: "/software-developer-dubai", label: "Software Developer in Dubai" },
  { href: "/mobile-app-developer-dubai", label: "Mobile App Developer Dubai" },
  { href: "/web-developer-uae", label: "Web Developer in UAE" },
  { href: "/ecommerce-website-development-dubai", label: "E-Commerce Development Dubai" },
  { href: "/react-nextjs-developer-dubai", label: "React & Next.js Developer Dubai" },
  { href: "/website-development-cost-dubai", label: "Website Cost in Dubai (AED)" },
  { href: "/web-developer-kerala", label: "Web Developer in Kerala" },
  { href: "/software-developer-kerala", label: "Software Developer in Kerala" },
  { href: "/app-developer-kerala", label: "App Developer in Kerala" },
  { href: "/web-developer-malappuram", label: "Malappuram" },
  { href: "/web-developer-kozhikode", label: "Kozhikode" },
  { href: "/web-developer-kochi", label: "Kochi" },
];

export default function CaseStudyRelatedServices() {
  return (
    <section className="mt-14 rounded-2xl border border-white/10 bg-white/[0.02] p-6 space-y-4">
      <h2 className="text-base font-bold text-white uppercase tracking-wider">
        Hire Sayyan for Similar Projects in Dubai, UAE &amp; Kerala
      </h2>
      <div className="flex flex-wrap gap-2.5">
        {regionalLinks.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="px-4 py-2 rounded-full border border-white/15 bg-white/5 hover:bg-white hover:text-black text-xs font-medium text-neutral-200 transition-colors"
          >
            {item.label}
          </Link>
        ))}
      </div>
    </section>
  );
}
