"use client";

import { motion } from "framer-motion";
import { Users, Briefcase, MessageCircle, Phone, Mail, MapPin, Lock, Loader2 } from "lucide-react";
import { useState } from "react";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeInOut" as const } },
};
const stagger = { show: { transition: { staggerChildren: 0.1 } } };

type FormState = "idle" | "loading" | "success" | "error";

export default function ContactPage() {
  const [formState, setFormState] = useState<FormState>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [fields, setFields] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    enquiry: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFields((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState("loading");
    setErrorMsg("");

    const enquiryLabel =
      fields.enquiry === "partner" ? "Partnership Enquiry"
      : fields.enquiry === "funding" ? "Funding Support"
      : "General Enquiry";

    try {
      const res = await fetch(process.env.NEXT_PUBLIC_FORMSPREE_URL!, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: fields.name,
          email: fields.email,
          company: fields.company,
          phone: fields.phone,
          enquiry: enquiryLabel,
          message: fields.message,
          _subject: `New ${enquiryLabel} from ${fields.name}${fields.company ? ` – ${fields.company}` : ""}`,
        }),
      });

      const data = await res.json();

      if (data.ok) {
        setFormState("success");
      } else {
        const msg = data.errors?.map((e: { message: string }) => e.message).join(", ");
        setErrorMsg(msg || "Something went wrong. Please try again.");
        setFormState("error");
      }
    } catch {
      setErrorMsg("Network error. Please check your connection and try again.");
      setFormState("error");
    }
  };

  return (
    <>
      {/* ══ HERO / FORM ══════════════════════════════════ */}
      <section className="bg-cs-navy pt-[68px] overflow-hidden lg:min-h-[620px] relative">
        {/* Mobile city image banner — shown below nav, fades into navy */}
        <div className="lg:hidden relative overflow-hidden h-44">
          <img
            src="/contact-bg.jpeg"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover object-[center_20%]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-cs-navy/20 via-cs-navy/40 to-cs-navy" />
        </div>

        {/* City photo — right side desktop */}
        <div className="absolute right-0 top-0 bottom-0 w-[42%] hidden lg:block">
          <img
            src="/contact-bg.jpeg"
            alt="City skyline at sunset"
            className="w-full h-full object-cover object-[center_20%]"
          />
          {/* Gradient fade — strong on left edge to blend into navy */}
          <div className="absolute inset-0 bg-gradient-to-r from-cs-navy from-0% via-cs-navy/40 via-25% to-transparent to-60%" />
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center py-14 lg:py-16 relative z-10">

          {/* Left */}
          <motion.div
            initial="hidden"
            animate="show"
            variants={stagger}
            className="space-y-6 relative z-10"
          >
            <motion.span
              variants={fadeUp}
              className="font-dm text-xs font-semibold text-cs-green tracking-[0.16em] uppercase"
            >
              Contact Us
            </motion.span>
            <motion.h1
              variants={fadeUp}
              className="font-playfair text-4xl lg:text-5xl font-bold text-white leading-[1.1]"
            >
              Let&apos;s Start a<br />Conversation
            </motion.h1>
            <div className="w-10 h-[3px] bg-cs-green rounded-full" />
            <motion.p
              variants={fadeUp}
              className="font-dm text-[15px] text-white/65 leading-[1.75] max-w-[400px]"
            >
              Whether you&apos;re looking to partner with us or just want to learn
              more, we&apos;d love to hear from you.
            </motion.p>

            <motion.ul variants={stagger} className="space-y-5 pt-2">
              {[
                {
                  icon: <Users size={20} />,
                  title: "Partnership Enquiries",
                  desc: "Learn how we can work together to create value and support your business.",
                },
                {
                  icon: <Briefcase size={20} />,
                  title: "Funding Support",
                  desc: "Discuss potential funding pathways and commercial support options for your business or clients.",
                },
                {
                  icon: <MessageCircle size={20} />,
                  title: "General Enquiries",
                  desc: "Have a question? Our team is here to help.",
                },
              ].map(({ icon, title, desc }) => (
                <motion.li key={title} variants={fadeUp} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full border-2 border-cs-teal/30 flex items-center justify-center text-cs-green shrink-0 mt-0.5">
                    {icon}
                  </div>
                  <div>
                    <h4 className="font-dm text-sm font-semibold text-white mb-0.5">{title}</h4>
                    <p className="font-dm text-sm text-white/55 leading-relaxed">{desc}</p>
                  </div>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>

          {/* Right – Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative z-10"
          >
            <div className="bg-white rounded-xl shadow-2xl p-8">
              <h2 className="font-playfair text-xl font-bold text-cs-gray-900 mb-6">
                Send Us a Message
              </h2>

              {formState === "success" ? (
                <div className="py-12 text-center">
                  <div className="w-14 h-14 rounded-full bg-cs-green/10 border-2 border-cs-green/30 flex items-center justify-center mx-auto mb-4">
                    <Mail size={24} className="text-cs-green" />
                  </div>
                  <h3 className="font-playfair text-lg font-semibold text-cs-gray-900 mb-2">
                    Message Sent!
                  </h3>
                  <p className="font-dm text-sm text-cs-gray-500">
                    Thank you — we&apos;ll be in touch within one business day.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Full Name */}
                  <div className="relative">
                    <input
                      type="text"
                      name="name"
                      value={fields.name}
                      onChange={handleChange}
                      placeholder="Full Name"
                      required
                      className="w-full border border-cs-gray-200 rounded px-4 py-3 font-dm text-sm text-cs-gray-800 placeholder-cs-gray-300 focus:outline-none focus:border-cs-teal transition-colors pr-10"
                    />
                    <Users size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-cs-gray-300 pointer-events-none" />
                  </div>

                  {/* Email */}
                  <div className="relative">
                    <input
                      type="email"
                      name="email"
                      value={fields.email}
                      onChange={handleChange}
                      placeholder="Email Address"
                      required
                      className="w-full border border-cs-gray-200 rounded px-4 py-3 font-dm text-sm text-cs-gray-800 placeholder-cs-gray-300 focus:outline-none focus:border-cs-teal transition-colors pr-10"
                    />
                    <Mail size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-cs-gray-300 pointer-events-none" />
                  </div>

                  {/* Company */}
                  <div className="relative">
                    <input
                      type="text"
                      name="company"
                      value={fields.company}
                      onChange={handleChange}
                      placeholder="Company Name"
                      className="w-full border border-cs-gray-200 rounded px-4 py-3 font-dm text-sm text-cs-gray-800 placeholder-cs-gray-300 focus:outline-none focus:border-cs-teal transition-colors pr-10"
                    />
                    <Briefcase size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-cs-gray-300 pointer-events-none" />
                  </div>

                  {/* Phone */}
                  <div className="relative">
                    <input
                      type="tel"
                      name="phone"
                      value={fields.phone}
                      onChange={handleChange}
                      placeholder="Phone Number"
                      className="w-full border border-cs-gray-200 rounded px-4 py-3 font-dm text-sm text-cs-gray-800 placeholder-cs-gray-300 focus:outline-none focus:border-cs-teal transition-colors pr-10"
                    />
                    <Phone size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-cs-gray-300 pointer-events-none" />
                  </div>

                  {/* Enquiry type */}
                  <div className="relative">
                    <select
                      name="enquiry"
                      value={fields.enquiry}
                      onChange={handleChange}
                      className="w-full border border-cs-gray-200 rounded px-4 py-3 font-dm text-sm text-cs-gray-400 focus:outline-none focus:border-cs-teal transition-colors appearance-none bg-white"
                    >
                      <option value="" disabled>How can we help?</option>
                      <option value="partner">Partnership Enquiry</option>
                      <option value="funding">Funding Support</option>
                      <option value="general">General Enquiry</option>
                    </select>
                    <svg
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-cs-gray-300 pointer-events-none"
                      fill="none" stroke="currentColor" viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>

                  {/* Message */}
                  <div className="relative">
                    <textarea
                      name="message"
                      value={fields.message}
                      onChange={handleChange}
                      placeholder="Your Message"
                      rows={4}
                      required
                      className="w-full border border-cs-gray-200 rounded px-4 py-3 font-dm text-sm text-cs-gray-800 placeholder-cs-gray-300 focus:outline-none focus:border-cs-teal transition-colors resize-none"
                    />
                  </div>

                  {/* Error message */}
                  {formState === "error" && (
                    <p className="font-dm text-xs text-red-500 bg-red-50 border border-red-100 rounded px-3 py-2">
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={formState === "loading"}
                    className="w-full py-3.5 bg-cs-forest text-white font-dm text-sm font-semibold rounded hover:bg-cs-forest-light transition-colors duration-200 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {formState === "loading" ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />
                        Sending…
                      </>
                    ) : (
                      "Send Message"
                    )}
                  </button>

                  <div className="flex items-center justify-center gap-2 pt-1">
                    <Lock size={12} className="text-cs-gray-300" />
                    <p className="font-dm text-xs text-cs-gray-300">
                      Your information is secure and will never be shared.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ══ GET IN TOUCH CARDS ═══════════════════════════ */}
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
              Get in Touch
            </h2>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {[
              {
                icon: <Phone size={24} />,
                label: "Phone",
                line1: "0203 627 0430",
                line2: "Mon – Fri, 9:00am – 5:00pm",
                href: "tel:02036270430",
              },
              {
                icon: <Mail size={24} />,
                label: "Email",
                line1: "hello@capitalspring.co.uk",
                line2: "We aim to reply within one business day.",
                href: "mailto:hello@capitalspring.co.uk",
              },
              {
                icon: <MapPin size={24} />,
                label: "Office",
                line1: "16 The Boundaries",
                line2: "Lympsham\nBS24 0DF\nUnited Kingdom",
                href: "https://maps.google.com/?q=16+The+Boundaries+Lympsham+BS24+0DF",
              },
            ].map(({ icon, label, line1, line2, href }) => (
              <motion.a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                variants={fadeUp}
                className="flex flex-col items-center text-center border border-cs-gray-100 rounded-lg p-8 hover:shadow-md hover:border-cs-teal/20 transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-full border-2 border-cs-teal/30 flex items-center justify-center text-cs-teal mb-4">
                  {icon}
                </div>
                <h3 className="font-playfair text-xl font-bold text-cs-gray-900 mb-3">
                  {label}
                </h3>
                <p className="font-dm text-base font-medium text-cs-gray-800 mb-1">{line1}</p>
                <p className="font-dm text-sm text-cs-gray-400 whitespace-pre-line leading-relaxed">
                  {line2}
                </p>
              </motion.a>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}
