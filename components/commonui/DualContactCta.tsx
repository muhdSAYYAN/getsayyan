import Link from "next/link";
import { Phone, MessageCircle, ArrowRight } from "lucide-react";

interface DualContactCtaProps {
  variant: "india-primary" | "uae-primary";
  primaryLabel?: string;
  secondaryLinkHref?: string;
  secondaryLinkLabel?: string;
}

export default function DualContactCta({
  variant,
  primaryLabel,
  secondaryLinkHref,
  secondaryLinkLabel,
}: DualContactCtaProps) {
  const isUaePrimary = variant === "uae-primary";

  const primaryBlock = isUaePrimary
    ? {
        badge: "Primary Contact — UAE (Dubai)",
        number: "+971 58 810 3378",
        tel: "tel:+971588103378",
        wa: "https://wa.me/971588103378",
        area: "Serving Dubai, Abu Dhabi, Sharjah & all UAE",
      }
    : {
        badge: "Primary Contact — India (Kerala)",
        number: "+91 80862 32426",
        tel: "tel:+918086232426",
        wa: "https://wa.me/918086232426",
        area: "Near Kacherippadi Stand, Manjeri, Malappuram, Kerala 676123",
      };

  const secondaryBlock = isUaePrimary
    ? {
        badge: "Secondary Contact — India (Kerala)",
        number: "+91 80862 32426",
        tel: "tel:+918086232426",
        wa: "https://wa.me/918086232426",
        area: "Manjeri, Malappuram, Kerala, India",
      }
    : {
        badge: "Secondary Contact — UAE (Dubai)",
        number: "+971 58 810 3378",
        tel: "tel:+971588103378",
        wa: "https://wa.me/971588103378",
        area: "Dubai, United Arab Emirates",
      };

  return (
    <div className="pt-8 border-t border-white/10 space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
        {/* Primary Contact Card */}
        <div className="rounded-2xl border border-white/25 bg-white/[0.05] p-6 flex flex-col justify-between gap-4">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-widest text-emerald-400 mb-1">
              {primaryBlock.badge}
            </p>
            <p className="text-xl font-bold text-white">{primaryBlock.number}</p>
            <p className="text-xs text-neutral-400 mt-1">{primaryBlock.area}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <a
              href={primaryBlock.wa}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-black font-bold text-xs uppercase tracking-wider hover:bg-neutral-200 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              {isUaePrimary ? "WhatsApp UAE" : "WhatsApp India"}
            </a>
            <a
              href={primaryBlock.tel}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/25 bg-white/10 text-white font-bold text-xs uppercase tracking-wider hover:bg-white/20 transition-colors"
            >
              <Phone className="w-4 h-4" />
              Call {primaryBlock.number}
            </a>
          </div>
        </div>

        {/* Secondary Contact Card */}
        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 flex flex-col justify-between gap-4">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-widest text-neutral-400 mb-1">
              {secondaryBlock.badge}
            </p>
            <p className="text-lg font-bold text-white">{secondaryBlock.number}</p>
            <p className="text-xs text-neutral-500 mt-1">{secondaryBlock.area}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <a
              href={secondaryBlock.wa}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 text-emerald-300 font-bold text-xs uppercase tracking-wider hover:bg-emerald-500/20 transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              {isUaePrimary ? "WhatsApp India" : "WhatsApp UAE"}
            </a>
            <a
              href={secondaryBlock.tel}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/15 bg-white/5 text-neutral-200 font-bold text-xs uppercase tracking-wider hover:bg-white/15 transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              Call
            </a>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <Link
          href="/contact"
          className="inline-flex items-center gap-3 px-10 py-4 bg-white text-black font-bold uppercase tracking-widest text-xs rounded-full hover:bg-neutral-200 transition-all shadow-[0_0_30px_rgba(255,255,255,0.15)]"
        >
          {primaryLabel || "Get a Free Project Quote"} <ArrowRight className="w-4 h-4" />
        </Link>
        {secondaryLinkHref && secondaryLinkLabel && (
          <Link
            href={secondaryLinkHref}
            className="inline-flex items-center gap-3 px-8 py-4 border border-white/20 text-white/80 font-mono text-xs uppercase tracking-widest rounded-full hover:border-white/50 hover:text-white transition-all"
          >
            {secondaryLinkLabel}
          </Link>
        )}
      </div>
    </div>
  );
}
