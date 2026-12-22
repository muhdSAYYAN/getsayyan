"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { RiMenu4Fill, RiCloseLargeFill } from "react-icons/ri";
import { ChevronDown } from "lucide-react";

const dubaiLinks = [
  { href: "/web-developer-dubai", label: "Web Developer in Dubai" },
  { href: "/software-developer-dubai", label: "Software Developer in Dubai" },
  { href: "/mobile-app-developer-dubai", label: "Mobile App Developer Dubai" },
  { href: "/web-developer-uae", label: "Web Developer in UAE" },
  { href: "/web-developer-abu-dhabi", label: "Web Developer in Abu Dhabi" },
  { href: "/web-developer-sharjah", label: "Web Developer in Sharjah" },
  { href: "/ecommerce-website-development-dubai", label: "E-Commerce in Dubai" },
  { href: "/react-nextjs-developer-dubai", label: "React & Next.js Dubai" },
  { href: "/website-development-cost-dubai", label: "Website Cost Dubai (AED)" },
  { href: "/hire-web-developer-gcc", label: "GCC & Saudi Services" },
];

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDubaiOpen, setIsDubaiOpen] = useState(false);
  const [isMobileDubaiOpen, setIsMobileDubaiOpen] = useState(false);
  const lastScrollY = useRef(0);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > 50);

      if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
        setIsMenuOpen(false);
        setIsDubaiOpen(false);
      }
      lastScrollY.current = currentScrollY;
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsDubaiOpen(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleLogoClick = () => {
    setIsMenuOpen(false);
    setIsDubaiOpen(false);
    if (pathname === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      router.push("/");
    }
  };

  return (
    <nav
      className="fixed top-4 left-0 right-0 z-[100] transition-all duration-500 ease-in-out px-4 translate-y-0 opacity-100"
      aria-label="Main navigation"
    >
      <div
        className={`max-w-7xl mx-auto rounded-2xl transition-all duration-500 border border-white/5 backdrop-blur-md ${
          isScrolled ? "bg-black/60 py-2 shadow-2xl" : "bg-transparent py-4"
        }`}
      >
        <div className="flex items-center justify-between px-6">
          {/* Logo / Name - Click to go Home Top */}
          <button
            onClick={handleLogoClick}
            className="flex items-center space-x-3 group"
            aria-label="Sayyan Home"
          >
            <span className="text-white text-xl md:text-2xl font-bold tracking-wider font-sans hover:opacity-80 transition-opacity">
              SAYYAN
            </span>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="/about"
              onClick={() => setIsMenuOpen(false)}
              className="text-sm uppercase tracking-widest text-white/70 hover:text-white transition-colors"
            >
              About
            </Link>
            <Link
              href="/services"
              onClick={() => setIsMenuOpen(false)}
              className="text-sm uppercase tracking-widest text-white/70 hover:text-white transition-colors"
            >
              Services
            </Link>

            {/* Dubai / UAE Dropdown */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setIsDubaiOpen(true)}
              onMouseLeave={() => setIsDubaiOpen(false)}
            >
              <button
                type="button"
                onClick={() => setIsDubaiOpen((prev) => !prev)}
                aria-expanded={isDubaiOpen}
                className="flex items-center gap-1.5 text-sm uppercase tracking-widest text-white/70 hover:text-white transition-colors"
              >
                <span>Dubai / UAE</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    isDubaiOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <div
                className={`absolute top-full left-0 pt-3 transition-all duration-200 ${
                  isDubaiOpen
                    ? "opacity-100 translate-y-0 pointer-events-auto"
                    : "opacity-0 -translate-y-2 pointer-events-none"
                }`}
              >
                <div className="w-64 rounded-2xl bg-[#0e0e10]/95 backdrop-blur-xl border border-white/10 shadow-2xl p-2 flex flex-col">
                  {dubaiLinks.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsDubaiOpen(false)}
                      className="px-4 py-2.5 rounded-xl text-xs tracking-wider text-white/75 hover:text-white hover:bg-white/10 transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Link
              href="/works"
              onClick={() => setIsMenuOpen(false)}
              className="text-sm uppercase tracking-widest text-white/70 hover:text-white transition-colors"
            >
              Case Studies
            </Link>
            <Link
              href="/contact"
              onClick={() => setIsMenuOpen(false)}
              className="text-sm uppercase tracking-widest text-white/70 hover:text-white transition-colors"
            >
              Let&apos;s Talk
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-white"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          >
            {isMenuOpen ? (
              <RiCloseLargeFill size={24} />
            ) : (
              <RiMenu4Fill size={24} />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            isMenuOpen ? "max-h-[600px] opacity-100 mt-4" : "max-h-0 opacity-0"
          }`}
        >
          <div className="flex flex-col space-y-4 px-6 pb-6 border-t border-white/10 pt-6">
            <Link
              href="/services"
              onClick={() => setIsMenuOpen(false)}
              className="text-left text-lg font-medium text-white/80"
            >
              Services
            </Link>
            <Link
              href="/about"
              onClick={() => setIsMenuOpen(false)}
              className="text-left text-lg font-medium text-white/80"
            >
              About
            </Link>

            <div>
              <button
                type="button"
                onClick={() => setIsMobileDubaiOpen((prev) => !prev)}
                className="flex items-center justify-between w-full text-left text-lg font-medium text-white/80"
              >
                <span>Dubai / UAE</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    isMobileDubaiOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {isMobileDubaiOpen && (
                <div className="mt-2 pl-4 flex flex-col space-y-2 border-l border-white/10">
                  {dubaiLinks.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => {
                        setIsMenuOpen(false);
                        setIsMobileDubaiOpen(false);
                      }}
                      className="text-sm text-white/70 hover:text-white py-1"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/case-studies"
              onClick={() => setIsMenuOpen(false)}
              className="text-left text-lg font-medium text-white/80"
            >
              Case Studies
            </Link>
            <Link
              href="/contact"
              onClick={() => setIsMenuOpen(false)}
              className="text-left text-lg font-medium text-white/80"
            >
              Let&apos;s Talk
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
