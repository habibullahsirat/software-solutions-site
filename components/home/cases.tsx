"use client";

import { Eyebrow, SectionTitle } from "./shared";

export default function Cases() {
  const cases = [
    [
      "case-1.jpg",
      "Finance",
      "Astra Bank — Cloud Migration & Modernization",
      "Migrated a 40-branch banking platform to a secure multi-cloud architecture.",
    ],
    [
      "case-2.jpg",
      "Healthcare",
      "Medix Health — Patient Platform",
      "A connected platform built around secure, simpler patient experiences.",
    ],
    [
      "case-3.jpg",
      "SaaS",
      "Nexora — Product Modernization",
      "A faster, more resilient product platform ready for global growth.",
    ],
  ];
  return (
    <section id="case-studies" className="px-5 py-24">
      <div className="mx-auto max-w-[1240px]">
        <SectionTitle
          label="Case Studies"
          title="Real Projects, Real Results"
          text="See how thoughtful technology helps ambitious teams solve meaningful business challenges."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {cases.map(([image, tag, title, description]) => (
            <article
              key={title}
              className="overflow-hidden rounded-xl border border-slate-200 bg-white"
            >
              <img
                src={`/texvian/images/${image}`}
                alt=""
                className="h-52 w-full object-cover"
              />
              <div className="p-6">
                <span className="text-[10px] font-bold uppercase tracking-widest text-blue-600">
                  {tag}
                </span>
                <h3 className="mt-2 text-lg font-bold leading-snug text-[#10162a]">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  {description}
                </p>
                <a
                  href="#contact"
                  className="mt-4 inline-block text-sm font-bold text-blue-600"
                >
                  Read case study →
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
