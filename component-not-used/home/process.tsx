"use client";

import { Eyebrow, SectionTitle } from "./shared";

export default function Process() {
  const items = [
    ["01", "Discover", "Understand goals, constraints and success metrics."],
    ["02", "Plan", "Scope, roadmap and technical architecture."],
    ["03", "Design", "Wireframes and UI/UX aligned to your brand."],
    ["04", "Build", "Agile engineering with regular demos and feedback."],
    ["05", "Launch", "Careful release, monitoring and team enablement."],
    ["06", "Grow", "Continuous improvement as your needs evolve."],
  ];
  return (
    <section className="bg-[#f6f8fb] px-5 py-24">
      <div className="mx-auto max-w-[1240px]">
        <SectionTitle
          label="How We Work"
          title="A Proven Delivery Process"
          text="Clear steps, shared ownership and no surprises from the first conversation to launch and beyond."
        />
        <div className="nx-stagger grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(([n, t, d]) => (
            <div
              key={n}
              className="rounded-xl border border-slate-200 bg-white p-6"
            >
              <span className="font-mono text-sm font-bold text-teal-500">
                STEP {n}
              </span>
              <h3 className="mt-4 text-xl font-bold text-[#10162a]">{t}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-500">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
