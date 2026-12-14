"use client";

import { Eyebrow, SectionTitle } from "./shared";
import { serviceItems } from "./data";

export default function Services() {
  return (
    <section id="services" className="bg-[#f6f8fb] px-5 py-24">
      <div className="mx-auto max-w-[1240px]">
        <SectionTitle
          label="What We Do"
          title="End-to-End IT & Technology Services"
          text="From strategy through implementation and ongoing support, we provide everything your business needs to thrive in a digital world."
        />
        <div className="nx-stagger grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {serviceItems.map(([n, icon, title, desc]) => (
            <a
              href="#contact"
              key={n}
              className="group rounded-xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-900/5"
            >
              <div className="flex items-center justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-blue-50 text-xl text-[#2f5dff] transition group-hover:bg-[#2f5dff] group-hover:text-white">
                  <i className={`bi ${icon}`} />
                </span>
                <span className="font-mono text-xs text-slate-300">{n}</span>
              </div>
              <h3 className="mt-5 text-lg font-bold text-[#10162a]">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-500">{desc}</p>
              <span className="mt-5 inline-block text-sm font-bold text-[#2f5dff]">
                Explore service{" "}
                <i className="bi bi-arrow-right ml-1 transition group-hover:ml-2" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
