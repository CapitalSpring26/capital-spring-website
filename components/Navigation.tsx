"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/partnerships", label: "Partnerships" },
  { href: "/solutions", label: "Solutions" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navigation() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 bg-white transition-shadow duration-300 ${
        scrolled ? "shadow-[0_2px_20px_rgba(0,0,0,0.1)]" : "shadow-[0_1px_4px_rgba(0,0,0,0.06)]"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between h-[68px]">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 shrink-0">
          <div className="relative w-12 h-12">
            <Image
              src="/logo-mark.png"
              alt="Capital Spring"
              fill
              className="object-contain"
              sizes="48px"
              priority
            />
          </div>
          <span
            className="font-dm text-[15px] font-bold tracking-[0.08em] text-cs-navy uppercase hidden sm:block"
            style={{ letterSpacing: "0.06em" }}
          >
            Capital Spring
          </span>
        </Link>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-7 lg:gap-8">
          {NAV_LINKS.map(({ href, label }) => {
            const isActive =
              href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={`relative font-dm text-sm font-medium transition-colors duration-200 pb-1 ${
                    isActive
                      ? "text-cs-gray-900"
                      : "text-cs-gray-500 hover:text-cs-gray-900"
                  }`}
                >
                  {label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-cs-green rounded-full" />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* CTA */}
        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden md:inline-flex items-center px-5 py-[10px] bg-cs-forest text-white font-dm text-sm font-medium rounded-[4px] hover:bg-cs-forest-light transition-colors duration-200"
          >
            Contact Us
          </Link>

          {/* Mobile Toggle */}
          <button
            className="md:hidden text-cs-gray-600 p-1"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-cs-gray-100 px-6 py-4 space-y-3">
          {NAV_LINKS.map(({ href, label }) => {
            const isActive =
              href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={`block font-dm text-sm font-medium py-2 border-b border-cs-gray-100 ${
                  isActive ? "text-cs-green" : "text-cs-gray-700"
                }`}
              >
                {label}
              </Link>
            );
          })}
          <Link
            href="/contact"
            className="block mt-3 text-center py-3 bg-cs-forest text-white font-dm text-sm font-medium rounded"
          >
            Contact Us
          </Link>
        </div>
      )}
    </header>
  );
}
