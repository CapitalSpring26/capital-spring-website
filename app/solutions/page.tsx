"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Users,
  Zap,
  FileText,
  Shield,
  CheckCircle,
  BarChart2,
  Lightbulb,
  Leaf,
  TrendingUp,
  MapPin,
  Building2,
  FlaskConical,
  Target,
  Rocket,
  User,
  Headphones,
  Check,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeInOut" as const } },
};
const stagger = { show: { transition: { staggerChildren: 0.1 } } };

const fundingTypes = [
  {
    icon: <Users size={22} />,
    title: "Business Grants",
    desc: "Non-repayable funding to support business growth, innovation and expansion.",
  },
  {
    icon: <Lightbulb size={22} />,
    title: "Innovation Funding",
    desc: "Support for research, development and commercialisation of innovative products and services.",
  },
  {
    icon: <Leaf size={22} />,
    title: "Green & Sustainability Funding",
    desc: "Funding to accelerate the transition to a low-carbon, sustainable business.",
  },
  {
    icon: <TrendingUp size={22} />,
    title: "Growth Funding",
    desc: "Capital to fuel expansion, increase working capital and enter new markets.",
  },
  {
    icon: <MapPin size={22} />,
    title: "Regional Development Funding",
    desc: "Funding to support businesses in specific regions and underrepresented communities.",
  },
  {
    icon: <Building2 size={22} />,
    title: "SME Expansion Funding",
    desc: "Finance to support expansion, hiring, infrastructure and capability building.",
  },
  {
    icon: <FlaskConical size={22} />,
    title: "R&D Tax Incentive Support",
    desc: "Maximise your R&D tax relief claims and ensure full compliance with HMRC regulations.",
  },
  {
    icon: <Target size={22} />,
    title: "Sector-Specific Funding",
    desc: "Specialist funding for key industries including tech, manufacturing, energy and more.",
  },
];

const steps = [
  {
    n: 1,
    icon: <Users size={20} />,
    title: "Understand",
    desc: "We understand your clients' business, goals and funding requirements.",
  },
  {
    n: 2,
    icon: <Target size={20} />,
    title: "Identify",
    desc: "We identify the most suitable funding opportunities and assess eligibility.",
  },
  {
    n: 3,
    icon: <FileText size={20} />,
    title: "Prepare",
    desc: "We prepare a compelling application with strong evidence and clear rationale.",
  },
  {
    n: 4,
    icon: <Rocket size={20} />,
    title: "Submit",
    desc: "We submit the application and liaise with funders throughout the process.",
  },
  {
    n: 5,
    icon: <CheckCircle size={20} />,
    title: "Secure & Support",
    desc: "We support clients through funding decisions and provide ongoing support.",
  },
];

export default function SolutionsPage() {
  return (
    <>
      {/* ══ HERO ══════════════════════════════════════════ */}
      <section className="bg-cs-navy pt-[68px] overflow-hidden">
        {/* Full-width grid so image reaches right viewport edge */}
        <div className="grid grid-cols-1 lg:grid-cols-2 lg:min-h-[520px]">
          {/* Left — mirror max-w-7xl centering on left half */}
          <div className="lg:flex lg:justify-end">
            <motion.div
              initial="hidden"
              animate="show"
              variants={stagger}
              className="py-12 lg:py-20 px-6 lg:px-10 space-y-5 flex flex-col justify-center w-full lg:max-w-[640px]"
            >
              <motion.span
                variants={fadeUp}
                className="font-dm text-xs font-semibold text-cs-green tracking-[0.16em] uppercase"
              >
                Solutions
              </motion.span>
              <motion.h1
                variants={fadeUp}
                className="font-playfair text-4xl lg:text-5xl font-bold text-white leading-[1.1]"
              >
                Comprehensive Funding Solutions for Your Clients
              </motion.h1>
              <motion.p
                variants={fadeUp}
                className="font-dm text-[15px] text-white/65 leading-[1.75] max-w-[440px]"
              >
                We identify, structure and secure the right funding solutions to
                help your clients grow, manage cash flow and achieve their
                strategic objectives.
              </motion.p>
              <motion.div variants={fadeUp} className="flex flex-wrap gap-3 pt-1">
                <Link
                  href="/contact"
                  className="inline-flex items-center px-6 py-3 bg-cs-forest text-white font-dm text-sm font-medium rounded hover:bg-cs-forest-light transition-colors duration-200"
                >
                  Contact Us
                </Link>
                <Link
                  href="#business-grants"
                  className="inline-flex items-center px-6 py-3 border border-white/30 text-white font-dm text-sm font-medium rounded hover:border-white/60 hover:bg-white/5 transition-colors duration-200"
                >
                  Explore Our Services
                </Link>
              </motion.div>
            </motion.div>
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
                src="/solutions-hero.jpeg"
                alt="London city buildings"
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-cs-navy/20 to-transparent" />
            </div>
          </motion.div>
        </div>

        {/* Mobile-only hero image */}
        <div className="lg:hidden relative overflow-hidden h-56">
          <img
            src="/solutions-hero.jpeg"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-cs-navy/60 via-cs-navy/20 to-transparent" />
        </div>

        {/* Feature strip */}
        <div className="border-t border-white/10 bg-white/5">
          <div className="max-w-7xl mx-auto px-6 lg:px-10 py-4">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              {[
                { icon: <Users size={15} />, text: "Expert Funding Specialists" },
                { icon: <Zap size={15} />, text: "AI-Powered Opportunity Matching" },
                { icon: <FileText size={15} />, text: "End-to-End Application Support" },
                { icon: <Shield size={15} />, text: "Secure & Legally Compliant" },
                { icon: <CheckCircle size={15} />, text: "Transparent & Compliant Process" },
              ].map(({ icon, text }) => (
                <div key={text} className="flex items-center gap-2 text-white/80">
                  <span className="text-cs-green shrink-0">{icon}</span>
                  <span className="font-dm text-[13px] font-medium leading-tight">{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══ TYPES OF FUNDING ═════════════════════════════ */}
      <section id="business-grants" className="bg-white py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <h2 className="font-playfair text-3xl lg:text-4xl font-bold text-cs-gray-900 section-rule">
              Types of Funding We Support
            </h2>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {fundingTypes.map(({ icon, title, desc }) => (
              <motion.div
                key={title}
                variants={fadeUp}
                className="bg-white border border-cs-gray-100 rounded-lg p-6 hover:shadow-md hover:border-cs-teal/20 transition-all duration-300 group"
              >
                <div className="text-cs-teal mb-3 group-hover:text-cs-green transition-colors">
                  {icon}
                </div>
                <h3 className="font-playfair text-[16px] font-semibold text-cs-gray-900 mb-2 leading-snug">
                  {title}
                </h3>
                <p className="font-dm text-sm text-cs-gray-500 leading-relaxed mb-4">
                  {desc}
                </p>
                <Link
                  href="/contact"
                  className="font-dm text-sm text-cs-teal font-medium hover:text-cs-green transition-colors inline-flex items-center gap-1"
                >
                  Learn more →
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ══ MORE THAN JUST FUNDING ════════════════════════ */}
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
              More Than Just Funding
            </h2>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {[
              {
                icon: <Rocket size={22} />,
                title: "Strategic Guidance",
                desc: "We provide expert advice to align funding with your client's business goals and long-term strategy.",
              },
              {
                icon: <User size={22} />,
                title: "Eligibility & Assessment",
                desc: "We assess eligibility and match your clients with the most suitable funding solutions available.",
              },
              {
                icon: <FileText size={22} />,
                title: "Application Excellence",
                desc: "Our team prepares compelling applications that meet funder criteria and maximise success rates.",
              },
              {
                icon: <Headphones size={22} />,
                title: "Ongoing Support",
                desc: "We offer ongoing support from submission to funding and beyond.",
              },
            ].map(({ icon, title, desc }) => (
              <motion.div key={title} variants={fadeUp} className="flex flex-col items-start">
                <div className="w-12 h-12 rounded-full border-2 border-cs-teal/30 flex items-center justify-center text-cs-green mb-4">
                  {icon}
                </div>
                <h3 className="font-dm text-sm font-semibold text-white mb-2">{title}</h3>
                <p className="font-dm text-sm text-white/55 leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ══ SUPPORTING EVERY SECTOR ══════════════════════ */}
      <section className="bg-white py-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 lg:min-h-[420px]">
          {/* Left text — mirror max-w-7xl centering on left half */}
          <div className="lg:flex lg:justify-end">
            <div className="py-12 lg:py-16 px-6 lg:px-10 xl:px-16 flex flex-col justify-center w-full lg:max-w-[640px]">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <span className="font-dm text-xs font-semibold text-cs-green tracking-[0.12em] uppercase mb-3 block">
                  Access Valuable Resources
                </span>
                <h2 className="font-playfair text-3xl lg:text-4xl font-bold text-cs-gray-900 mb-4 leading-tight">
                  Supporting Businesses Across Every Sector
                </h2>
                <p className="font-dm text-[15px] text-cs-gray-500 leading-relaxed mb-6">
                  We work with accountants to unlock funding for clients across a
                  wide range of industries including:
                </p>
                <div className="grid grid-cols-2 gap-y-2 gap-x-6 mb-8">
                  {[
                    "Technology & Software",
                    "Construction & Engineering",
                    "Manufacturing",
                    "Retail & E-commerce",
                    "Health & Life Sciences",
                    "Hospitality & Leisure",
                    "Professional Services",
                    "And many more",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2">
                      <Check size={14} className="text-cs-green shrink-0" />
                      <span className="font-dm text-sm text-cs-gray-600">{item}</span>
                    </div>
                  ))}
                </div>
                <Link
                  href="/contact"
                  className="inline-flex items-center px-6 py-3 bg-cs-forest text-white font-dm text-sm font-medium rounded hover:bg-cs-forest-light transition-colors duration-200"
                >
                  Contact Us
                </Link>
              </motion.div>
            </div>
          </div>

          {/* Right image — fills to viewport edge */}
          <div className="relative hidden lg:block min-h-[420px]">
            <img
              src="/solutions-sector.jpeg"
              alt="City skyline"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
          </div>
        </div>

        {/* Mobile-only sector image */}
        <div className="lg:hidden relative overflow-hidden h-52">
          <img
            src="/solutions-sector.jpeg"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-white/50 to-transparent" />
        </div>
      </section>

      {/* ══ OUR PROVEN APPROACH ══════════════════════════ */}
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
              Our Proven Approach
            </h2>
          </motion.div>

          {/* Mobile: vertical steps */}
          <div className="sm:hidden max-w-sm mx-auto space-y-0">
            {steps.map(({ n, icon, title, desc }, idx) => (
              <div key={n} className="relative flex items-start gap-4 pb-7">
                {idx < steps.length - 1 && (
                  <div className="absolute left-[21px] top-11 bottom-0 w-px border-l-2 border-dashed border-cs-gray-200" />
                )}
                <div className="w-11 h-11 rounded-full bg-cs-forest text-white flex items-center justify-center font-dm text-base font-bold shadow-md shrink-0 z-10">
                  {n}
                </div>
                <div className="pt-1.5 flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-cs-teal">{icon}</span>
                    <h4 className="font-playfair text-[15px] font-semibold text-cs-gray-900 leading-snug">{title}</h4>
                  </div>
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
            className="hidden sm:flex items-start justify-center gap-0"
          >
            {steps.map(({ n, icon, title, desc }, idx) => (
              <div key={n} className="flex items-start gap-0">
                <motion.div
                  variants={fadeUp}
                  className="flex flex-col items-center min-w-[130px]"
                >
                  <div className="w-12 h-12 rounded-full bg-cs-forest text-white flex items-center justify-center font-dm text-lg font-bold mb-1 shadow-md">
                    {n}
                  </div>
                  <div className="w-10 h-10 rounded-full border-2 border-cs-teal/30 flex items-center justify-center text-cs-teal mt-2 mb-3 bg-white shadow-sm">
                    {icon}
                  </div>
                  <h4 className="font-playfair text-sm font-semibold text-cs-gray-900 text-center">
                    {title}
                  </h4>
                  <p className="font-dm text-xs text-cs-gray-500 text-center leading-relaxed mt-1 max-w-[120px]">
                    {desc}
                  </p>
                </motion.div>
                {idx < steps.length - 1 && (
                  <div className="flex items-center pt-5 mx-1 shrink-0">
                    <div className="w-6 border-t-2 border-dashed border-cs-gray-200" />
                    <span className="text-cs-gray-300 text-xs">→</span>
                  </div>
                )}
              </div>
            ))}
          </motion.div>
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
              Ready to Deliver More Value<br className="hidden sm:block" />
              to Your Clients?
            </h2>
            <p className="font-dm text-[15px] text-white/65 mb-8">
              Partner with Capital Spring and unlock new funding opportunities for
              the businesses you support.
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
