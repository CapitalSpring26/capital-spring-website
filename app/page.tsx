"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  TrendingUp,
  Users,
  Settings,
  Zap,
  Shield,
  User,
  Search,
  FileText,
  CheckCircle,
  Leaf,
  BarChart2,
  MapPin,
  Building2,
  FlaskConical,
  Target,
  Lightbulb,
  Check,
} from "lucide-react";

/* ─── Animation Variants ─────────────────────────────── */
const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeInOut" as const } },
};
const stagger = { show: { transition: { staggerChildren: 0.1 } } };

/* ─── Hero Chart SVG ──────────────────────────────────── */
function HeroChart() {
  const bars = [
    { x: 28, h: 80, color: "#1C4538" },
    { x: 98, h: 120, color: "#245A48" },
    { x: 168, h: 168, color: "#3B8272" },
    { x: 238, h: 220, color: "#4EAF92" },
    { x: 308, h: 278, color: "#7DCAB4" },
  ];
  const baseY = 310;
  return (
    <svg
      viewBox="0 0 420 330"
      className="w-full h-full"
      aria-hidden="true"
    >
      {/* Subtle radial glow */}
      <defs>
        <radialGradient id="glow" cx="80%" cy="30%" r="60%">
          <stop offset="0%" stopColor="#4EAF92" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#4EAF92" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="340" cy="80" rx="180" ry="160" fill="url(#glow)" />

      {/* Grid lines */}
      {[60, 130, 200, 270].map((y) => (
        <line key={y} x1="16" y1={y} x2="390" y2={y} stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
      ))}

      {/* Bars */}
      {bars.map(({ x, h, color }) => (
        <rect
          key={x}
          x={x}
          y={baseY - h}
          width={52}
          height={h}
          rx={4}
          fill={color}
        />
      ))}

      {/* Growth curve */}
      <path
        d="M54 270 C120 230, 200 160, 334 45"
        stroke="#7DCAB4"
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
      />

      {/* Dots on curve */}
      {[
        [54, 270],
        [124, 214],
        [194, 164],
        [264, 100],
        [334, 45],
      ].map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={5} fill="#7DCAB4" />
      ))}
      <circle cx={334} cy={45} r={9} fill="#7DCAB4" fillOpacity="0.3" />
      <circle cx={334} cy={45} r={5} fill="#7DCAB4" />

      {/* X-axis baseline */}
      <line x1="16" y1={baseY + 2} x2="390" y2={baseY + 2} stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
    </svg>
  );
}

/* ─── Feature Strip Item ──────────────────────────────── */
function FeatureItem({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <div className="flex items-center gap-2 text-white/80">
      <span className="text-cs-green shrink-0">{icon}</span>
      <span className="font-dm text-[13px] font-medium leading-tight">{text}</span>
    </div>
  );
}

/* ─── Why Partner Card ────────────────────────────────── */
function WhyCard({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <motion.div variants={fadeUp} className="flex flex-col items-center text-center px-2">
      <div className="w-14 h-14 rounded-full border-2 border-cs-teal/30 flex items-center justify-center text-cs-teal mb-4">
        {icon}
      </div>
      <h3 className="font-playfair text-[15px] font-semibold text-cs-gray-900 mb-2 leading-snug">
        {title}
      </h3>
      <p className="font-dm text-sm text-cs-gray-500 leading-relaxed">{desc}</p>
    </motion.div>
  );
}

/* ─── Step ────────────────────────────────────────────── */
function Step({
  number,
  icon,
  title,
  desc,
  last,
}: {
  number: number;
  icon: React.ReactNode;
  title: string;
  desc: string;
  last?: boolean;
}) {
  return (
    <div className="flex items-start">
      <div className="flex flex-col items-center text-center w-[150px] shrink-0">
        <span className="font-dm text-xs font-semibold text-cs-gray-400 mb-1">{number}.</span>
        <div className="w-12 h-12 rounded-full border-2 border-cs-gray-200 flex items-center justify-center text-cs-teal bg-white shadow-sm">
          {icon}
        </div>
        <h4 className="font-playfair text-sm font-semibold text-cs-gray-900 mt-3 leading-snug px-2">
          {title}
        </h4>
        <p className="font-dm text-xs text-cs-gray-500 leading-relaxed mt-1.5 px-3">
          {desc}
        </p>
      </div>
      {!last && (
        <div className="flex items-center mt-6 shrink-0 text-cs-gray-300">
          <svg width="32" height="16" viewBox="0 0 32 16" fill="none" className="shrink-0">
            <line x1="0" y1="8" x2="24" y2="8" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 3" />
            <path d="M22 4L28 8L22 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      )}
    </div>
  );
}

/* ─── Funding Type Card ───────────────────────────────── */
function FundingCard({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <motion.div variants={fadeUp} className="flex items-start gap-3.5 py-2">
      <span className="text-cs-green shrink-0 mt-0.5">{icon}</span>
      <div>
        <h4 className="font-dm text-sm font-semibold text-white mb-1">{title}</h4>
        <p className="font-dm text-xs text-white/55 leading-relaxed">{desc}</p>
      </div>
    </motion.div>
  );
}

/* ─── PAGE ────────────────────────────────────────────── */
export default function HomePage() {
  return (
    <>
      {/* ══ HERO ══════════════════════════════════════════ */}
      <section className="pt-[68px] relative overflow-hidden bg-cs-navy">
        {/* DT London background — fills full section, slightly faded */}
        <img
          src="/dt-london.jpeg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-35"
        />
        {/* Gradient overlay — strong on left for text readability, fades right */}
        <div className="absolute inset-0 bg-gradient-to-r from-cs-navy/95 via-cs-navy/75 to-cs-navy/40" />

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 min-h-[480px] flex items-center">
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="show"
            className="py-16 lg:py-20 space-y-6 max-w-[580px]"
          >
            <motion.h1
              variants={fadeUp}
              className="font-playfair text-4xl lg:text-5xl font-bold text-white leading-[1.12]"
            >
              Funding Solutions for Modern Accounting Firms
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="font-dm text-[15px] text-white/70 leading-[1.75] max-w-[440px]"
            >
              Capital Spring partners with accountants to identify, manage, and
              access business funding opportunities through a streamlined,
              AI-assisted process.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/partnerships"
                className="inline-flex items-center px-6 py-3 bg-cs-forest text-white font-dm text-sm font-medium rounded hover:bg-cs-forest-light transition-colors duration-200"
              >
                Become a Partner
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center px-6 py-3 border border-white/30 text-white font-dm text-sm font-medium rounded hover:border-white/60 hover:bg-white/5 transition-colors duration-200"
              >
                Book a Strategy Call
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Feature Strip */}
        <div className="border-t border-white/10 bg-white/5 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-6 lg:px-10 py-4">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:flex lg:justify-evenly gap-x-4 gap-y-3">
              <FeatureItem icon={<MapPin size={15} />} text="UK-Focused Funding Specialists" />
              <FeatureItem icon={<Zap size={15} />} text="AI-Assisted Opportunity Matching" />
              <FeatureItem icon={<FileText size={15} />} text="End-to-End Application Support" />
              <FeatureItem icon={<Shield size={15} />} text="White-Label Partnership Model" />
              <FeatureItem icon={<CheckCircle size={15} />} text="Transparent & Compliant Process" />
            </div>
          </div>
        </div>
      </section>

      {/* ══ WHY PARTNER ══════════════════════════════════ */}
      <section className="bg-white py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <h2 className="font-playfair text-3xl lg:text-4xl font-bold text-cs-gray-900 section-rule">
              Why Partner With Capital Spring?
            </h2>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-6"
          >
            <WhyCard
              icon={<TrendingUp size={22} />}
              title="New Revenue Stream"
              desc="Add high-value funding advisory services to your offering."
            />
            <WhyCard
              icon={<Users size={22} />}
              title="Stronger Client Relationships"
              desc="Increase client satisfaction and become a more strategic business partner."
            />
            <WhyCard
              icon={<Settings size={22} />}
              title="Fully Managed Process"
              desc="We handle the sourcing, paperwork, submissions, and communication end-to-end."
            />
            <WhyCard
              icon={<Zap size={22} />}
              title="Intelligent & Efficient"
              desc="AI-assisted tools deliver faster results and better outcomes."
            />
            <WhyCard
              icon={<Shield size={22} />}
              title="Zero Risk, Full Compliance"
              desc="A transparent, compliant process that protects your reputation."
            />
          </motion.div>
        </div>
      </section>

      {/* ══ HOW IT WORKS ═════════════════════════════════ */}
      <section className="bg-cs-gray-50 py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <h2 className="font-playfair text-3xl lg:text-4xl font-bold text-cs-gray-900 section-rule">
              How It Works
            </h2>
          </motion.div>

          {/* Mobile: vertical step list */}
          <div className="md:hidden max-w-sm mx-auto space-y-0">
            {[
              { n: 1, icon: <User size={18} />, title: "Refer Your Client", desc: "Submit a simple referral through our secure partner portal." },
              { n: 2, icon: <Search size={18} />, title: "Funding Assessment", desc: "We identify suitable funding opportunities and assess eligibility." },
              { n: 3, icon: <FileText size={18} />, title: "Application Support", desc: "We manage the entire application process and handle all documentation." },
              { n: 4, icon: <CheckCircle size={18} />, title: "Outcome & Support", desc: "Funding secured, and ongoing support provided every step of the way." },
            ].map(({ n, icon, title, desc }, idx, arr) => (
              <div key={n} className="relative flex items-start gap-4 pb-7">
                {idx < arr.length - 1 && (
                  <div className="absolute left-[19px] top-10 bottom-0 w-px border-l-2 border-dashed border-cs-gray-200" />
                )}
                <div className="w-10 h-10 rounded-full border-2 border-cs-gray-200 flex items-center justify-center text-cs-teal bg-white shadow-sm shrink-0 z-10">
                  {icon}
                </div>
                <div className="pt-0.5 flex-1">
                  <span className="font-dm text-[11px] font-semibold text-cs-gray-400 uppercase tracking-wide">{n}. Step</span>
                  <h4 className="font-playfair text-[15px] font-semibold text-cs-gray-900 leading-snug mb-1">{title}</h4>
                  <p className="font-dm text-sm text-cs-gray-500 leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop: horizontal step flow */}
          <div className="hidden md:flex items-start justify-center flex-wrap gap-y-8">
            {[
              { n: 1, icon: <User size={20} />, title: "Refer Your Client", desc: "Submit a simple referral through our secure partner portal.", last: false },
              { n: 2, icon: <Search size={20} />, title: "Funding Assessment", desc: "We identify suitable funding opportunities and assess eligibility.", last: false },
              { n: 3, icon: <FileText size={20} />, title: "Application Support", desc: "We manage the entire application process and handle all documentation.", last: false },
              { n: 4, icon: <CheckCircle size={20} />, title: "Outcome & Support", desc: "Funding secured, and ongoing support provided every step of the way.", last: true },
            ].map(({ n, icon, title, desc, last }) => (
              <Step key={n} number={n} icon={icon} title={title} desc={desc} last={last} />
            ))}
          </div>
        </div>
      </section>

      {/* ══ TYPES OF FUNDING ═════════════════════════════ */}
      <section className="bg-cs-navy py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <h2 className="font-playfair text-3xl lg:text-4xl font-bold text-white section-rule">
              Types of Funding We Support
            </h2>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-6"
          >
            <FundingCard
              icon={<BarChart2 size={18} />}
              title="Business Grants"
              desc="Non-repayable funding to support business growth and projects."
            />
            <FundingCard
              icon={<Lightbulb size={18} />}
              title="Innovation Funding"
              desc="Support for research, development and innovation initiatives."
            />
            <FundingCard
              icon={<Leaf size={18} />}
              title="Green & Sustainability"
              desc="Funding for energy efficiency, sustainability and net-zero projects."
            />
            <FundingCard
              icon={<TrendingUp size={18} />}
              title="Growth Funding"
              desc="Capital to help businesses scale, expand and enter new markets."
            />
            <FundingCard
              icon={<MapPin size={18} />}
              title="Regional Development"
              desc="Funding tailored to support businesses in specific locations."
            />
            <FundingCard
              icon={<Building2 size={18} />}
              title="SME Expansion Funding"
              desc="Finance to support expansion, hiring and infrastructure."
            />
            <FundingCard
              icon={<FlaskConical size={18} />}
              title="R&D Tax Incentive Support"
              desc="Maximise claims and ensure full compliance with HMRC."
            />
            <FundingCard
              icon={<Target size={18} />}
              title="Sector-Specific Funding"
              desc="Specialist funding for key industries and emerging sectors."
            />
          </motion.div>
        </div>
      </section>

      {/* ══ BUILT FOR ACCOUNTANTS (SPLIT) ════════════════ */}
      <section className="bg-white py-0">
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:min-h-[480px]">
            {/* Left – Image + text */}
            <div className="lg:col-span-7 relative">
              {/* Background building image — full bleed to left edge */}
              <img
                src="/home-building.jpeg"
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
              {/* Mobile: top-to-bottom gradient so image shows through at bottom; Desktop: left-to-right */}
              <div className="absolute inset-0 bg-gradient-to-b from-white/92 via-white/75 to-white/40 lg:bg-gradient-to-r lg:from-white/80 lg:via-white/60 lg:to-white/20" />

              {/* Content overlay */}
              <div className="relative z-10 p-10 lg:p-16 flex flex-col justify-center h-full">
                <span className="font-dm text-xs font-semibold text-cs-green tracking-[0.12em] uppercase mb-3">
                  Built for Accountants
                </span>
                <h2 className="font-playfair text-3xl lg:text-[2.2rem] font-bold text-cs-gray-900 leading-tight mb-4 max-w-[420px]">
                  A Partnership That Works for You and Your Clients
                </h2>
                <p className="font-dm text-sm text-cs-gray-500 leading-relaxed mb-6 max-w-[400px]">
                  We work behind the scenes as an extension of your firm,
                  providing expert funding support while you maintain the client
                  relationship.
                </p>
                <ul className="space-y-2.5">
                  {[
                    "White-label service – we represent your firm",
                    "No client conflict – we strengthen your relationship",
                    "Minimal admin – we handle the heavy lifting",
                    "Regular updates and transparent communication",
                    "Professional, compliant and confidential",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check size={15} className="text-cs-green mt-0.5 shrink-0" />
                      <span className="font-dm text-sm text-cs-gray-600">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right – Our Promise card */}
            <div className="lg:col-span-5 bg-cs-navy flex items-center justify-center p-10 lg:p-14 relative overflow-hidden">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="max-w-[340px]"
              >
                <h3 className="font-playfair text-2xl font-bold text-white mb-5">
                  Our Promise
                </h3>
                <p className="font-dm text-sm text-white/70 leading-[1.8] mb-6">
                  We combine deep funding expertise with intelligent technology
                  to deliver better outcomes, faster.
                </p>
                <p className="font-dm text-sm text-white/90 font-medium leading-relaxed">
                  Your clients succeed.<br />Your firm grows.
                </p>
                <div className="mt-8 pt-6 border-t border-white/10 flex items-center gap-3">
                  <img
                    src="/footer-logo.jpeg"
                    alt="Capital Spring"
                    className="w-12 h-12 object-cover"
                    style={{ mixBlendMode: 'lighten' }}
                  />
                  <div>
                    <p className="font-dm text-[11px] font-bold tracking-[0.08em] uppercase text-white/50">
                      Capital Spring
                    </p>
                    <p className="font-dm text-[11px] text-cs-green">
                      Funding Partner
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
      </section>

      {/* ══ CTA BANNER ═══════════════════════════════════ */}
      <section className="bg-cs-forest py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-playfair text-3xl lg:text-4xl font-bold text-white mb-3 leading-tight">
              Ready to Unlock New Opportunities<br className="hidden sm:block" />
              for Your Firm and Your Clients?
            </h2>
            <p className="font-dm text-[15px] text-white/65 mb-8">
              Partner with Capital Spring and start delivering more value today.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/partnerships"
                className="inline-flex items-center px-7 py-3.5 border-2 border-white text-white font-dm text-sm font-medium rounded hover:bg-white hover:text-cs-forest transition-colors duration-200"
              >
                Become a Partner
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center px-7 py-3.5 border-2 border-white/30 text-white font-dm text-sm font-medium rounded hover:border-white hover:bg-white/10 transition-colors duration-200"
              >
                Book a Strategy Call
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
