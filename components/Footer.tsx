import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin } from "lucide-react";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/partnerships", label: "Partnerships" },
  { href: "/solutions", label: "Solutions" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const solutions = [
  { href: "/solutions#business-grants", label: "Business Grants" },
  { href: "/solutions#business-grants", label: "Innovation Funding" },
  { href: "/solutions#business-grants", label: "Growth Funding" },
  { href: "/solutions#business-grants", label: "R&D Support" },
  { href: "/solutions", label: "More Funding Solutions" },
];

const company = [
  { href: "/about", label: "About Us" },
  { href: "/about#approach", label: "Our Approach" },
  { href: "/partnerships#partnership-models", label: "Partnership Model" },
  { href: "/contact", label: "Careers" },
  { href: "/contact", label: "Get in Touch" },
];

export default function Footer() {
  return (
    <footer className="bg-cs-navy text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-14 pb-8">
        {/* Top Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-10 border-b border-white/10">
          {/* Brand Col */}
          <div className="lg:col-span-1 space-y-4">
            <div className="flex items-start gap-3">
              <div className="relative w-9 h-9 shrink-0 mt-[-2px]">
                <Image
                  src="/footer-logo.jpeg"
                  alt="Capital Spring"
                  fill
                  sizes="36px"
                  className="object-cover"
                  style={{ mixBlendMode: "lighten" }}
                />
              </div>
              <Link href="/">
                <h4 className="font-dm text-sm font-semibold text-white uppercase tracking-wider">
                  Capital Spring
                </h4>
              </Link>
            </div>
            <p className="font-dm text-sm text-white/60 leading-relaxed max-w-[200px]">
              Powering business growth through funding.
            </p>
            {/* Social icons */}
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://www.linkedin.com/company/capital-spring"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-8 h-8 rounded-full border border-white/15 flex items-center justify-center text-white/50 hover:text-white hover:border-white/40 transition-colors duration-200"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                  <rect x="2" y="9" width="4" height="12"/>
                  <circle cx="4" cy="4" r="2"/>
                </svg>
              </a>
              <a
                href="mailto:hello@capitalspring.co.uk"
                aria-label="Email"
                className="w-8 h-8 rounded-full border border-white/15 flex items-center justify-center text-white/50 hover:text-white hover:border-white/40 transition-colors duration-200"
              >
                <Mail size={14} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-dm text-sm font-semibold text-white mb-4 uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map(({ href, label }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="font-dm text-sm text-white/60 hover:text-white transition-colors duration-200"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions */}
          <div>
            <h4 className="font-dm text-sm font-semibold text-white mb-4 uppercase tracking-wider">
              Solutions
            </h4>
            <ul className="space-y-2.5">
              {solutions.map(({ href, label }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="font-dm text-sm text-white/60 hover:text-white transition-colors duration-200"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-dm text-sm font-semibold text-white mb-4 uppercase tracking-wider">
              Company
            </h4>
            <ul className="space-y-2.5">
              {company.map(({ href, label }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="font-dm text-sm text-white/60 hover:text-white transition-colors duration-200"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-dm text-sm font-semibold text-white mb-4 uppercase tracking-wider">
              Get in Touch
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <Phone size={15} className="text-cs-green mt-0.5 shrink-0" />
                <a
                  href="tel:02036270430"
                  className="font-dm text-sm text-white/60 hover:text-white transition-colors"
                >
                  0203 627 0430
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail size={15} className="text-cs-green mt-0.5 shrink-0" />
                <a
                  href="mailto:hello@capitalspring.co.uk"
                  className="font-dm text-sm text-white/60 hover:text-white transition-colors break-all"
                >
                  hello@capitalspring.co.uk
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin size={15} className="text-cs-green mt-1 shrink-0" />
                <a
                  href="https://maps.google.com/?q=16+The+Boundaries+Lympsham+BS24+0DF"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-dm text-sm text-white/60 hover:text-white transition-colors not-italic leading-relaxed"
                >
                  16 The Boundaries,<br />
                  Lympsham, BS24 0DF<br />
                  United Kingdom
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-dm text-xs text-white/40">
            © 2026 Capital Spring Limited. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {[
              { label: "Privacy Policy", href: "/privacy" },
              { label: "Terms & Conditions", href: "/terms" },
              { label: "Cookie Policy", href: "/cookies" },
            ].map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                className="font-dm text-xs text-white/40 hover:text-white/70 transition-colors"
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
