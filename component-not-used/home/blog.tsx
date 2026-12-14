"use client";

import { Eyebrow, SectionTitle } from "./shared";

export default function Blog() {
  const articles = [
    [
      "blog-1.jpg",
      "AI & Automation",
      "How AI Is Quietly Automating the Boring Parts of B2B Operations",
      "The highest-ROI AI projects aren't chatbots — they're the invoice workflows, data handoffs and repetitive tasks teams deal with every day.",
    ],
    [
      "blog-2.jpg",
      "Cloud",
      "5 Signs Your Cloud Migration Plan Needs a Second Look",
      "A clear migration plan keeps cost, security and business continuity in view.",
    ],
    [
      "blog-3.jpg",
      "Cybersecurity",
      "Cybersecurity Basics Every Growing Business Gets Wrong",
      "Build habits and systems that protect your people, data and customer trust.",
    ],
  ];
  return (
    <section id="blog" className="bg-[#f6f8fb] px-5 py-24">
      <div className="mx-auto max-w-[1240px]">
        <SectionTitle
          label="Latest Insights"
          title="Ideas Worth Reading Before Your Next Project"
          text="Practical perspectives on technology, security and building for what comes next."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {articles.map(([im, cat, title, desc]) => (
            <article
              key={title}
              className="overflow-hidden rounded-xl border border-slate-200 bg-white"
            >
              <img
                src={`/texvian/images/${im}`}
                alt=""
                className="h-52 w-full object-cover"
              />
              <div className="p-6">
                <span className="text-[10px] font-bold uppercase tracking-widest text-blue-600">
                  {cat}
                </span>
                <h3 className="mt-2 text-lg font-bold leading-snug text-[#10162a]">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">{desc}</p>
                <a
                  href="#contact"
                  className="mt-4 inline-block text-sm font-bold text-blue-600"
                >
                  Read article →
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
