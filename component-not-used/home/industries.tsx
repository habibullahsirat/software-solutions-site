"use client";

import { Eyebrow, SectionTitle } from "./shared";

export default function Industries() {
  const data = [
    [
      "♡",
      "Healthcare",
      "HIPAA-aware systems for providers, payers and health-tech platforms.",
    ],
    [
      "▤",
      "Finance & Banking",
      "Secure, compliant platforms for banks, lenders and fintechs.",
    ],
    [
      "▱",
      "Education",
      "Learning platforms and campus systems that scale with enrollment.",
    ],
    [
      "▣",
      "E-commerce",
      "Frictionless shopping experiences and resilient commerce platforms.",
    ],
    [
      "⚙",
      "Manufacturing",
      "Connected operations, smart factories and modern supply chains.",
    ],
    [
      "♧",
      "Professional Services",
      "Modern tools for teams serving clients at every scale.",
    ],
  ];
  return (
    <section id="industries" className="px-5 py-24">
      <div className="mx-auto max-w-[1240px]">
        <SectionTitle
          label="Industries We Serve"
          title="Built for Regulated, Complex Environments"
          text="We understand the unique challenges of your industry and build secure solutions designed for your world."
        />
        <div className="nx-stagger grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {data.map(([i, t, d]) => (
            <div
              key={t}
              className="flex gap-4 rounded-xl border border-slate-200 p-6 transition hover:border-blue-200 hover:shadow-lg"
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-teal-50 text-xl text-teal-600">
                {i}
              </span>
              <div>
                <h3 className="font-bold text-[#10162a]">{t}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">{d}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
