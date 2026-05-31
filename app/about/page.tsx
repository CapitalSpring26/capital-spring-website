"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Target,
  Binoculars,
  Diamond,
  Users,
  Settings,
  Cog,
  Shield,
  BarChart2,
  Phone,
  Mail,
  MapPin,
  Check,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};
const stagger = { show: { transition: { staggerChildren: 0.1 } } };

export default function AboutPage() {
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
                About Capital Spring
              </motion.span>
              <motion.h1
                variants={fadeUp}
                className="font-playfair text-4xl lg:text-5xl font-bold text-white leading-[1.1]"
              >
                Funding Expertise.<br />Technology. Results.
              </motion.h1>
              <div className="w-12 h-[3px] bg-cs-green rounded-full" />
              <motion.p
                variants={fadeUp}
                className="font-dm text-[15px] text-white/65 leading-[1.75] max-w-[420px]"
              >
                We combine deep funding expertise with intelligent technology to
                help businesses secure the funding they need to grow and thrive.
              </motion.p>
              <motion.div variants={fadeUp}>
                <Link
                  href="#approach"
                  className="inline-flex items-center px-6 py-3 bg-cs-forest text-white font-dm text-sm font-medium rounded hover:bg-cs-forest-light transition-colors duration-200"
                >
                  Our Approach
                </Link>
              </motion.div>
            </motion.div>
          </div>

          {/* Right – city image, flush at top, fills to viewport edge */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:flex flex-col"
          >
            <div className="relative flex-1 rounded-tl-[200px] rounded-bl-[200px] overflow-hidden shadow-2xl">
              <img
                src="/about-hero.jpeg"
                alt="London skyline"
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-cs-navy/20 to-transparent" />
            </div>
          </motion.div>
        </div>

        {/* Mobile-only hero image */}
        <div className="lg:hidden relative overflow-hidden h-56">
          <img
            src="/about-hero.jpeg"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-cs-navy/70 via-cs-navy/20 to-transparent" />
        </div>
      </section>

      {/* ══ MISSION / VISION / VALUES ════════════════════ */}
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
              Our Mission, Vision &amp; Values
            </h2>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-0 divide-y md:divide-y-0 md:divide-x divide-cs-gray-100"
          >
            {/* Mission */}
            <motion.div variants={fadeUp} className="flex flex-col items-center text-center px-8 py-8">
              <div className="w-14 h-14 rounded-full border-2 border-cs-teal/30 flex items-center justify-center text-cs-teal mb-5">
                <Target size={24} />
              </div>
              <h3 className="font-playfair text-xl font-bold text-cs-gray-900 mb-3">
                Our Mission
              </h3>
              <p className="font-dm text-sm text-cs-gray-500 leading-[1.8]">
                To empower accounting firms and their clients by unlocking
                funding opportunities that drive growth, innovation, and
                long-term success.
              </p>
            </motion.div>

            {/* Vision */}
            <motion.div variants={fadeUp} className="flex flex-col items-center text-center px-8 py-8">
              <div className="w-14 h-14 rounded-full border-2 border-cs-teal/30 flex items-center justify-center text-cs-teal mb-5">
                <Binoculars size={24} />
              </div>
              <h3 className="font-playfair text-xl font-bold text-cs-gray-900 mb-3">
                Our Vision
              </h3>
              <p className="font-dm text-sm text-cs-gray-500 leading-[1.8]">
                To be the UK's most trusted funding partner for accountants and
                the businesses they support.
              </p>
            </motion.div>

            {/* Values */}
            <motion.div variants={fadeUp} className="flex flex-col items-center text-center px-8 py-8">
              <div className="w-14 h-14 rounded-full border-2 border-cs-teal/30 flex items-center justify-center text-cs-teal mb-5">
                <Diamond size={24} />
              </div>
              <h3 className="font-playfair text-xl font-bold text-cs-gray-900 mb-3">
                Our Values
              </h3>
              <ul className="space-y-2 text-left">
                {[
                  "Integrity in everything we do",
                  "Excellence in our expertise",
                  "Partnership at our core",
                  "Innovation through technology",
                  "Results that create real impact",
                ].map((v) => (
                  <li key={v} className="flex items-center gap-2">
                    <Check size={14} className="text-cs-green shrink-0" />
                    <span className="font-dm text-sm text-cs-gray-600">{v}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ══ WHY WE EXIST ═════════════════════════════════ */}
      <section className="bg-cs-navy overflow-hidden">
        {/* Full-width grid so image fills to viewport edge */}
        <div className="grid grid-cols-1 lg:grid-cols-2 lg:min-h-[380px]">
          {/* Left text — mirror max-w-7xl centering on left half */}
          <div className="lg:flex lg:justify-end">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="py-12 lg:py-20 px-6 lg:px-10 xl:px-16 flex flex-col justify-center w-full lg:max-w-[640px]"
            >
              <h2 className="font-playfair text-3xl lg:text-[2.2rem] font-bold text-white mb-4 leading-tight">
                Why Capital Spring Exists
              </h2>
              <div className="w-10 h-[3px] bg-cs-green rounded-full mb-5" />
              <p className="font-dm text-[15px] text-white/65 leading-[1.8] mb-7 max-w-[440px]">
                Businesses across the UK are missing out on vital funding simply
                because it's complex, time-consuming, and hard to navigate. We
                exist to change that.
              </p>
              <ul className="space-y-3">
                {[
                  "Funding is our speciality",
                  "We simplify the complex",
                  "We save time and reduce frustration",
                  "We help businesses achieve more",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-cs-green/20 border border-cs-green/40 flex items-center justify-center shrink-0">
                      <Check size={11} className="text-cs-green" />
                    </div>
                    <span className="font-dm text-sm text-white/75">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Right image — fills to viewport edge */}
          <div className="relative hidden lg:block min-h-[380px]">
            <img
              src="/about-sector.jpeg"
              alt="London city"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-cs-navy/40 to-transparent" />
          </div>
        </div>

        {/* Mobile-only image */}
        <div className="lg:hidden relative overflow-hidden h-52">
          <img
            src="/about-sector.jpeg"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-cs-navy/60 via-cs-navy/20 to-transparent" />
        </div>
      </section>

      {/* ══ OUR APPROACH ═════════════════════════════════ */}
      <section id="approach" className="bg-white py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <h2 className="font-playfair text-3xl lg:text-4xl font-bold text-cs-gray-900 section-rule">
              Our Approach
            </h2>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8"
          >
            {[
              {
                icon: <Users size={22} />,
                title: "Human Expertise",
                desc: "Our team of funding specialists brings deep knowledge and hands-on experience.",
              },
              {
                icon: <Settings size={22} />,
                title: "Intelligent Technology",
                desc: "AI-powered tools help us identify the right opportunities faster and more accurately.",
              },
              {
                icon: <Cog size={22} />,
                title: "Tailored Support",
                desc: "We take the time to understand each client's goals and deliver solutions that fit.",
              },
              {
                icon: <Shield size={22} />,
                title: "End-to-End Management",
                desc: "From opportunity identification to application submission, we manage the entire process.",
              },
              {
                icon: <BarChart2 size={22} />,
                title: "Better Outcomes",
                desc: "More funding. Less hassle. Stronger businesses. Sustainable growth.",
              },
            ].map(({ icon, title, desc }) => (
              <motion.div
                key={title}
                variants={fadeUp}
                className="flex flex-col items-center text-center"
              >
                <div className="w-14 h-14 rounded-full border-2 border-cs-teal/30 flex items-center justify-center text-cs-teal mb-4">
                  {icon}
                </div>
                <h3 className="font-playfair text-[15px] font-semibold text-cs-gray-900 mb-2">
                  {title}
                </h3>
                <p className="font-dm text-sm text-cs-gray-500 leading-relaxed">
                  {desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ══ GET IN TOUCH ═════════════════════════════════ */}
      <section className="bg-cs-gray-50 py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
            {/* Left text */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-playfair text-3xl lg:text-4xl font-bold text-cs-gray-900 mb-3">
                Get in Touch
              </h2>
              <div className="w-10 h-[3px] bg-cs-green rounded-full mb-5" />
              <p className="font-dm text-[15px] text-cs-gray-500 leading-[1.8]">
                If you have any questions, or would like to learn more about how
                we can support your business, get in touch with our team.
              </p>
            </motion.div>

            {/* Contact cards */}
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-4"
            >
              {[
                {
                  icon: <Phone size={22} />,
                  label: "Phone",
                  line1: "0203 627 0430",
                  line2: "",
                },
                {
                  icon: <Mail size={22} />,
                  label: "Email",
                  line1: "hello@capitalspring.co.uk",
                  line2: "We aim to reply within one business day.",
                },
                {
                  icon: <MapPin size={22} />,
                  label: "Office",
                  line1: "16 The Boundaries",
                  line2: "Lympsham, BS24 0DF\nUnited Kingdom",
                },
              ].map(({ icon, label, line1, line2 }) => (
                <motion.div
                  key={label}
                  variants={fadeUp}
                  className="bg-white rounded-lg border border-cs-gray-100 p-6 flex flex-col items-center text-center shadow-sm"
                >
                  <div className="w-12 h-12 rounded-full border-2 border-cs-teal/30 flex items-center justify-center text-cs-teal mb-3">
                    {icon}
                  </div>
                  <h4 className="font-playfair text-base font-semibold text-cs-gray-900 mb-2">
                    {label}
                  </h4>
                  <p className="font-dm text-sm text-cs-gray-600 font-medium">
                    {line1}
                  </p>
                  {line2 && (
                    <p className="font-dm text-xs text-cs-gray-400 mt-1 whitespace-pre-line">
                      {line2}
                    </p>
                  )}
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
