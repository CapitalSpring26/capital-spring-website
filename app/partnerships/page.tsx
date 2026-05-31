"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  TrendingUp,
  Users,
  Settings,
  Shield,
  User,
  Clock,
  BarChart2,
  CheckCircle,
  Check,
  Percent,
  Crown,
  ChevronDown,
} from "lucide-react";
import { useState } from "react";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeInOut" as const } },
};
const stagger = { show: { transition: { staggerChildren: 0.1 } } };

const FAQS = [
  {
    q: "How much does it cost to partner with Capital Spring?",
    a: "There are no upfront costs to partner with us. We work on a success-based model, meaning we only earn when your clients secure funding.",
  },
  {
    q: "Will my clients know I've referred them?",
    a: "That's entirely up to you. We can operate as a white-label extension of your firm or under our own brand, depending on your preference.",
  },
  {
    q: "What types of businesses do you work with?",
    a: "We work with SMEs across all sectors throughout the UK — from technology and manufacturing to hospitality and professional services.",
  },
  {
    q: "How and when do I get paid?",
    a: "Referral fees or revenue share payments are made on successful funding outcomes. We provide full transparency on timelines and amounts.",
  },
  {
    q: "How do you protect my client relationships?",
    a: "Client relationships remain yours at all times. We operate professionally and ethically, always protecting your firm's reputation.",
  },
  {
    q: "How do I refer a client?",
    a: "Simply email us your referral and any relevant information. We'll take it from there, keeping you informed throughout the process.",
  },
  {
    q: "What information do you need from me?",
    a: "We keep things simple — basic details about your client's business and funding needs are all we require to get started.",
  },
  {
    q: "Is there a minimum commitment?",
    a: "No. Our partnership model is flexible with no minimum commitment. You refer when it makes sense for your clients.",
  },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-cs-gray-100">
      <button
        className="w-full flex items-center justify-between py-4 text-left"
        onClick={() => setOpen((v) => !v)}
      >
        <span className="font-dm text-sm font-medium text-cs-gray-800 pr-4">{q}</span>
        <ChevronDown
          size={18}
          className={`text-cs-gray-400 shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <p className="font-dm text-sm text-cs-gray-500 leading-relaxed pb-4 pr-6">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function PartnershipsPage() {
  return (
    <>
      {/* ══ HERO ══════════════════════════════════════════ */}
      <section className="bg-cs-navy pt-[68px] overflow-hidden">
        {/* Full-width grid — image starts flush at section top */}
        <div className="grid grid-cols-1 lg:grid-cols-2 lg:min-h-[520px]">
          {/* Left — breadcrumb + text, mirroring max-w-7xl centering */}
          <div className="lg:flex lg:justify-end">
            <div className="py-10 lg:py-16 px-6 lg:px-10 flex flex-col justify-center w-full lg:max-w-[640px]">
              <p className="font-dm text-xs text-white/40 mb-5">
                <Link href="/" className="hover:text-white/70 transition-colors">Home</Link>
                {" / "}
                <span className="text-white/60">Partnerships</span>
              </p>
              <motion.div
                initial="hidden"
                animate="show"
                variants={stagger}
                className="space-y-5"
              >
                <motion.h1
                  variants={fadeUp}
                  className="font-playfair text-4xl lg:text-5xl font-bold text-white leading-[1.1]"
                >
                  A Partnership Model Built for Accountants
                </motion.h1>
                <motion.p
                  variants={fadeUp}
                  className="font-dm text-[15px] text-white/65 leading-[1.75] max-w-[440px]"
                >
                  We work behind the scenes as your funding partner, helping you
                  deliver exceptional value to your clients while creating a new
                  revenue stream for your firm.
                </motion.p>
                <motion.div variants={fadeUp} className="flex flex-wrap gap-3 pt-1">
                  <Link
                    href="/contact"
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
          </div>

          {/* Right image — no top padding, fills to viewport edge */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:flex flex-col"
          >
            <div className="relative flex-1 rounded-tl-[200px] rounded-bl-[200px] overflow-hidden shadow-2xl">
              <img
                src="/partnerships-hero.jpeg"
                alt="London skyline"
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-cs-navy/10 to-transparent" />
            </div>
          </motion.div>
        </div>

        {/* Mobile-only hero image */}
        <div className="lg:hidden relative overflow-hidden h-56">
          <img
            src="/partnerships-hero.jpeg"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-cs-navy/60 via-cs-navy/20 to-transparent" />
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
              Why Accountants Partner With Capital Spring
            </h2>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6"
          >
            {[
              {
                icon: <TrendingUp size={22} />,
                title: "New Revenue Stream",
                desc: "Add a high-value advisory service to your firm without added cost or complexity.",
              },
              {
                icon: <Users size={22} />,
                title: "Stronger Client Relationships",
                desc: "Provide more solutions to your clients and become a more strategic partner.",
              },
              {
                icon: <Settings size={22} />,
                title: "Fully Managed Service",
                desc: "We handle the entire process from opportunity identification to funding secured.",
              },
              {
                icon: <Shield size={22} />,
                title: "Zero Risk",
                desc: "No upfront costs, no liability, and no impact on your existing client relationships.",
              },
              {
                icon: <User size={22} />,
                title: "White-Label Approach",
                desc: "We operate as an extension of your firm, always protecting your brand.",
              },
              {
                icon: <Clock size={22} />,
                title: "Save Time",
                desc: "We do the heavy lifting so your team can stay focused on what matters.",
              },
            ].map(({ icon, title, desc }) => (
              <motion.div
                key={title}
                variants={fadeUp}
                className="flex flex-col items-center text-center"
              >
                <div className="w-12 h-12 rounded-full border-2 border-cs-teal/30 flex items-center justify-center text-cs-teal mb-3 shrink-0">
                  {icon}
                </div>
                <h3 className="font-playfair text-sm font-semibold text-cs-gray-900 mb-1.5 leading-snug min-h-[2.4rem] flex items-start justify-center">
                  {title}
                </h3>
                <p className="font-dm text-xs text-cs-gray-500 leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ══ PROCESS ══════════════════════════════════════ */}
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
              How Our Partnership Process Works
            </h2>
          </motion.div>

          {/* Mobile: vertical steps */}
          <div className="sm:hidden max-w-sm mx-auto space-y-0">
            {[
              { n: 1, title: "Introduction", desc: "You introduce your client to us via our secure partner portal." },
              { n: 2, title: "Discovery & Assessment", desc: "We assess the client's needs and identify suitable funding opportunities." },
              { n: 3, title: "Application Management", desc: "We manage the full application process, documentation and communications." },
              { n: 4, title: "Funding Outcome", desc: "We secure funding and keep you informed every step of the way." },
              { n: 5, title: "Ongoing Support", desc: "We provide ongoing support for future opportunities and compliance." },
            ].map(({ n, title, desc }, idx, arr) => (
              <div key={n} className="relative flex items-start gap-4 pb-7">
                {idx < arr.length - 1 && (
                  <div className="absolute left-[21px] top-11 bottom-0 w-px border-l-2 border-dashed border-cs-gray-200" />
                )}
                <div className="w-11 h-11 rounded-full bg-cs-navy text-white flex items-center justify-center font-dm text-base font-bold shadow-md shrink-0 z-10">
                  {n}
                </div>
                <div className="pt-1 flex-1">
                  <h4 className="font-playfair text-[15px] font-semibold text-cs-gray-900 leading-snug mb-1">{title}</h4>
                  <p className="font-dm text-sm text-cs-gray-500 leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop: horizontal flow */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="hidden sm:flex items-start justify-center gap-0 overflow-x-auto pb-4"
          >
            {[
              { n: 1, title: "Introduction", desc: "You introduce your client to us via our secure partner portal." },
              { n: 2, title: "Discovery & Assessment", desc: "We assess the client's needs and identify suitable funding opportunities." },
              { n: 3, title: "Application Management", desc: "We manage the full application process, documentation and communications." },
              { n: 4, title: "Funding Outcome", desc: "We secure funding and keep you informed every step of the way." },
              { n: 5, title: "Ongoing Support", desc: "We provide ongoing support for future opportunities and compliance." },
            ].map(({ n, title, desc }, idx) => (
              <div key={n} className="flex items-start gap-0">
                <motion.div
                  variants={fadeUp}
                  className="flex flex-col items-center min-w-[140px]"
                >
                  <div className="w-11 h-11 rounded-full bg-cs-navy text-white flex items-center justify-center font-dm text-base font-bold shadow-md mb-3">
                    {n}
                  </div>
                  <h4 className="font-playfair text-sm font-semibold text-cs-gray-900 text-center mb-1 min-h-[2.4rem] flex items-start justify-center">
                    {title}
                  </h4>
                  <p className="font-dm text-xs text-cs-gray-500 text-center leading-relaxed max-w-[120px]">
                    {desc}
                  </p>
                </motion.div>
                {idx < 4 && (
                  <div className="flex items-start pt-4 mx-1 shrink-0">
                    <div className="w-6 border-t-2 border-dashed border-cs-gray-200" />
                    <span className="text-cs-gray-300 text-xs">→</span>
                  </div>
                )}
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ══ PARTNERSHIP MODELS ═══════════════════════════ */}
      <section id="partnership-models" className="bg-cs-navy py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <h2 className="font-playfair text-3xl lg:text-4xl font-bold text-white section-rule">
              Flexible Partnership Models
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Left text */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-1 flex flex-col justify-center"
            >
              <h3 className="font-playfair text-xl font-bold text-white mb-3">
                Choose the model that works for you.
              </h3>
              <p className="font-dm text-sm text-white/60 leading-relaxed">
                We offer flexible, transparent partnership options designed to
                align with your firm's goals and client needs.
              </p>
            </motion.div>

            {/* Model cards */}
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-5"
            >
              {[
                {
                  icon: <Percent size={20} />,
                  title: "Referral Partnership",
                  desc: "Earn a referral fee for every successful funding outcome.",
                  features: [
                    "No ongoing commitments",
                    "Transparent fees",
                    "Simple and effective",
                  ],
                },
                {
                  icon: <Users size={20} />,
                  title: "Revenue Share Partnership",
                  desc: "Share in the success with an ongoing revenue model.",
                  features: [
                    "Long-term value",
                    "Aligned incentives",
                    "Scalable growth",
                  ],
                },
                {
                  icon: <Crown size={20} />,
                  title: "White-Label Partnership",
                  desc: "We operate under your brand as an extension of your firm.",
                  features: [
                    "Fully brand-aligned",
                    "Client-facing materials",
                    "Seamless client experience",
                  ],
                },
              ].map(({ icon, title, desc, features }) => (
                <motion.div
                  key={title}
                  variants={fadeUp}
                  className="bg-cs-navy-light rounded-lg border border-white/10 p-6 hover:border-cs-teal/30 transition-colors duration-300"
                >
                  <div className="w-10 h-10 rounded-full bg-cs-teal/20 border border-cs-teal/30 flex items-center justify-center text-cs-green mb-4">
                    {icon}
                  </div>
                  <h4 className="font-playfair text-base font-semibold text-white mb-2">
                    {title}
                  </h4>
                  <p className="font-dm text-sm text-white/55 leading-relaxed mb-4">{desc}</p>
                  <ul className="space-y-1.5">
                    {features.map((f) => (
                      <li key={f} className="flex items-center gap-2">
                        <Check size={13} className="text-cs-green shrink-0" />
                        <span className="font-dm text-xs text-white/65">{f}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </motion.div>
          </div>

          <p className="text-center font-dm text-xs text-white/35 mt-8 flex items-center justify-center gap-2">
            <Shield size={13} />
            All partnerships are underpinned by strict confidentiality, compliance and professional standards.
          </p>
        </div>
      </section>

      {/* ══ BUILT FOR ACCOUNTANTS (SPLIT) ════════════════ */}
      <section className="bg-white py-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 lg:min-h-[420px]">
          {/* Left text — mirror max-w-7xl centering on the left half */}
          <div className="lg:flex lg:justify-end">
            <div className="py-12 lg:py-16 px-6 lg:px-10 xl:px-16 flex flex-col justify-center w-full lg:max-w-[640px]">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="font-playfair text-3xl lg:text-4xl font-bold text-cs-gray-900 mb-3 leading-tight">
                  Built Specifically<br />for Accountants
                </h2>
                <div className="w-10 h-[3px] bg-cs-green rounded-full mb-5" />
                <p className="font-dm text-[15px] text-cs-gray-500 leading-relaxed mb-6">
                  We understand the accounting profession and the importance of
                  trust, compliance and client relationships.
                </p>
                <ul className="space-y-3">
                  {[
                    "You remain front and centre with your client.",
                    "We never compete with you.",
                    "All client data is handled securely and in line with GDPR.",
                    "We follow professional and ethical standards at all times.",
                    "We help you deliver more value, without more work.",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check size={14} className="text-cs-green mt-0.5 shrink-0" />
                      <span className="font-dm text-sm text-cs-gray-600">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </div>

          {/* Right image — fills to viewport edge */}
          <div className="relative hidden lg:block min-h-[420px]">
            <img
              src="/partnerships-waterfront.jpeg"
              alt="London waterfront"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
          </div>
        </div>

        {/* Mobile-only waterfront image */}
        <div className="lg:hidden relative overflow-hidden h-52">
          <img
            src="/partnerships-waterfront.jpeg"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-white/50 to-transparent" />
        </div>
      </section>

      {/* ══ DELIVER MORE VALUE ═══════════════════════════ */}
      <section className="bg-cs-gray-50 py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-center">
            {/* Left text */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-2"
            >
              <h2 className="font-playfair text-3xl font-bold text-cs-gray-900 mb-3 leading-tight">
                Deliver More Value.<br />Achieve More Together.
              </h2>
              <div className="w-10 h-[3px] bg-cs-green rounded-full mb-5" />
              <p className="font-dm text-[15px] text-cs-gray-500 leading-relaxed">
                Join a growing network of forward-thinking accounting firms who
                are unlocking new opportunities for their clients.
              </p>
            </motion.div>

            {/* Stats/pillars */}
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="lg:col-span-3 grid grid-cols-2 sm:grid-cols-4 gap-5"
            >
              {[
                {
                  icon: <BarChart2 size={22} />,
                  title: "Wide Range",
                  desc: "of funding opportunities across all sectors",
                },
                {
                  icon: <Settings size={22} />,
                  title: "End-to-End",
                  desc: "management from start to finish",
                },
                {
                  icon: <Users size={22} />,
                  title: "Long-Term",
                  desc: "partnerships built on trust and results",
                },
                {
                  icon: <Shield size={22} />,
                  title: "Compliance",
                  desc: "driven process with complete transparency",
                },
              ].map(({ icon, title, desc }) => (
                <motion.div
                  key={title}
                  variants={fadeUp}
                  className="flex flex-col items-center text-center"
                >
                  <div className="w-12 h-12 rounded-full border-2 border-cs-teal/30 flex items-center justify-center text-cs-teal mb-3 bg-white shadow-sm">
                    {icon}
                  </div>
                  <h4 className="font-playfair text-sm font-semibold text-cs-gray-900 mb-1">
                    {title}
                  </h4>
                  <p className="font-dm text-xs text-cs-gray-500 leading-relaxed">{desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ══ FAQ ══════════════════════════════════════════ */}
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
              Frequently Asked Questions
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12">
            {[FAQS.slice(0, 4), FAQS.slice(4)].map((col, ci) => (
              <div key={ci}>
                {col.map((faq) => (
                  <FAQItem key={faq.q} q={faq.q} a={faq.a} />
                ))}
              </div>
            ))}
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
              Ready to Add Funding Support<br className="hidden sm:block" />
              to Your Firm?
            </h2>
            <p className="font-dm text-[15px] text-white/65 mb-8">
              Let's discuss how we can create more value for your
              clients—together.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/contact"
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
