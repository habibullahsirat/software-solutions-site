"use client";

import { useState } from "react";
import { Eyebrow, SectionTitle } from "./shared";

export default function FAQ() {
  const [selected, setSelected] = useState(0);
  const qa = [
    [
      "What kinds of companies do you work with?",
      "We partner with ambitious teams of all sizes, across industries including healthcare, finance, education, SaaS and professional services.",
    ],
    [
      "Which cloud platforms do you support?",
      "We work primarily across AWS, Microsoft Azure and Google Cloud, and we're provider-agnostic — recommendations follow your needs.",
    ],
    [
      "How do you approach security?",
      "Security is part of every stage: architecture, development, operations and team practices. We align controls to your regulatory needs.",
    ],
    [
      "Can you work with our in-house engineering team?",
      "Absolutely. We often embed with internal teams, share knowledge and help establish practices that last beyond an engagement.",
    ],
    [
      "How do we get started?",
      "Tell us about your goals and constraints. We’ll set up a discovery conversation and map a practical path forward.",
    ],
  ];
  return (
    <section id="faq" className="px-5 py-24">
      <div className="mx-auto max-w-[850px]">
        <SectionTitle
          label="FAQ"
          title="Questions, Answered"
          text="A few things teams often ask before we get started."
        />
        <div className="space-y-3">
          {qa.map(([q, a], i) => (
            <div
              key={q}
              className="rounded-lg border border-slate-200 bg-white"
            >
              <button
                onClick={() => setSelected(selected === i ? -1 : i)}
                className="flex w-full items-center justify-between px-5 py-5 text-left text-sm font-bold text-[#10162a]"
              >
                {q}
                <span className="ml-4 text-lg text-blue-600">
                  {selected === i ? "−" : "+"}
                </span>
              </button>
              {selected === i && (
                <p className="border-t border-slate-100 px-5 py-4 text-sm leading-7 text-slate-500">
                  {a}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
