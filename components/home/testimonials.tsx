"use client";

import { Eyebrow, SectionTitle } from "./shared";

export default function Testimonials() {
  const quotes = [
    [
      "“Texvian helped us modernize our core platform without missing a beat. The team felt like an extension of ours from day one.”",
      "Sarah Mitchell",
      "CTO, Astra Bank",
    ],
    [
      "“Our cloud costs are down, deployment speed is up, and we finally have a partner who thinks ahead with us.”",
      "David Chen",
      "VP Engineering, Nexora",
    ],
    [
      "“Professional, thoughtful, and deeply skilled. They turned a complicated security program into a clear path forward.”",
      "Priya Natarajan",
      "CEO, Medix Health",
    ],
  ];
  return (
    <section className="bg-[#f6f8fb] px-5 py-24">
      <div className="mx-auto max-w-[1240px]">
        <SectionTitle
          label="Client Voices"
          title="Trusted by Teams Who Depend on Us"
          text="Our best measure of success is the trust our clients place in us."
        />
        <div className="grid gap-5 md:grid-cols-3">
          {quotes.map(([q, n, r]) => (
            <figure
              key={n}
              className="rounded-xl border border-slate-200 bg-white p-7"
            >
              <div className="text-sm tracking-widest text-amber-400">
                ★★★★★
              </div>
              <blockquote className="mt-5 min-h-28 text-[15px] leading-7 text-slate-600">
                {q}
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-5">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-blue-100 font-bold text-blue-600">
                  {n[0]}
                </span>
                <span>
                  <b className="block text-sm text-slate-800">{n}</b>
                  <small className="text-xs text-slate-400">{r}</small>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
