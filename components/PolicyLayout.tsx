"use client";

import Link from "next/link";

interface Section {
  heading: string;
  body: string;
}

interface PolicyLayoutProps {
  label: string;
  title: string;
  lastUpdated: string;
  intro?: string;
  sections: Section[];
}

export default function PolicyLayout({
  label,
  title,
  lastUpdated,
  intro,
  sections,
}: PolicyLayoutProps) {
  return (
    <>
      {/* Hero */}
      <section className="bg-cs-navy pt-[68px]">
        <div className="max-w-4xl mx-auto px-6 lg:px-10 py-14 lg:py-20">
          <span className="font-dm text-xs font-semibold text-cs-green tracking-[0.16em] uppercase block mb-3">
            {label}
          </span>
          <h1 className="font-playfair text-3xl lg:text-4xl font-bold text-white leading-tight mb-3">
            {title}
          </h1>
          <div className="w-10 h-[3px] bg-cs-green rounded-full mb-4" />
          <p className="font-dm text-sm text-white/45">Last Updated: {lastUpdated}</p>
        </div>
      </section>

      {/* Content */}
      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-4xl mx-auto px-6 lg:px-10">
          {intro && (
            <p className="font-dm text-base text-cs-gray-600 leading-[1.85] mb-10 pb-10 border-b border-cs-gray-100">
              {intro}
            </p>
          )}

          <div className="space-y-10">
            {sections.map(({ heading, body }) => (
              <div key={heading}>
                <h2 className="font-playfair text-xl font-bold text-cs-gray-900 mb-3">
                  {heading}
                </h2>
                <p className="font-dm text-[15px] text-cs-gray-500 leading-[1.85] whitespace-pre-line">
                  {body}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>
    </>
  );
}
