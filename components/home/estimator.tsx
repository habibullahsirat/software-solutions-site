"use client";

import { useState } from "react";
import { Eyebrow, SectionTitle } from "./shared";

export default function Estimator() {
  const [step, setStep] = useState("Web Application");
  const options = [
    "Web Application",
    "Mobile App",
    "Cloud Migration",
    "Cybersecurity",
    "Custom Software",
  ];
  return (
    <section id="estimator" className="bg-[#0a0e1c] px-5 py-24 text-white">
      <div className="mx-auto grid max-w-[1100px] items-center gap-12 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <Eyebrow>Project Cost Estimator</Eyebrow>
          <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-[42px]">
            Get a Ballpark Estimate in Minutes
          </h2>
          <p className="mt-5 leading-7 text-slate-400">
            Tell us a little about what you’re building. We’ll help you plan a
            realistic path forward.
          </p>
          <div className="mt-8 flex gap-3">
            <span className="text-2xl text-teal-300">✓</span>
            <p className="text-sm leading-6 text-slate-400">
              Quick, no-obligation estimate
              <br />
              Tailored to your project needs
            </p>
          </div>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/[.06] p-6 sm:p-8">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold">Step 1 of 4</span>
            <span className="text-xs text-slate-400">Project type</span>
          </div>
          <div className="mt-3 h-1 rounded bg-white/10">
            <div className="h-1 w-1/4 rounded bg-[#4d74ff]" />
          </div>
          <p className="mt-6 text-sm text-slate-300">
            What kind of project do you have in mind?
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {options.map((opt) => (
              <button
                key={opt}
                onClick={() => setStep(opt)}
                className={`rounded-lg border p-4 text-left text-sm ${step === opt ? "border-blue-400 bg-blue-500/15 text-white" : "border-white/10 text-slate-300 hover:border-white/30"}`}
              >
                {step === opt ? "◉" : "○"}
                <span className="ml-3">{opt}</span>
              </button>
            ))}
          </div>
          <div className="mt-6 flex justify-end">
            <button className="rounded-md bg-blue-600 px-5 py-3 text-sm font-bold">
              Continue →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
