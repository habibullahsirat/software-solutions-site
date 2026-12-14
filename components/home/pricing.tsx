"use client";

import { useState } from "react";
import { Eyebrow, SectionTitle } from "./shared";

export default function Pricing() {
  const [yearly, setYearly] = useState(false);
  const plans = [
    [
      "Starter",
      "For small businesses and startups getting started with dedicated IT",
      99,
      [
        "Essential support",
        "Monthly system reviews",
        "Email support",
        "Core security monitoring",
      ],
    ],
    [
      "Growth",
      "For growing teams that need proactive technology partnership",
      249,
      [
        "Everything in Starter",
        "Priority support",
        "Cloud management",
        "Quarterly strategy sessions",
      ],
    ],
    [
      "Enterprise",
      "For complex environments that demand full coverage",
      499,
      [
        "Everything in Growth",
        "Dedicated engineering team",
        "24/7 response",
        "Custom integrations",
      ],
    ],
  ];
  return (
    <section id="pricing" className="px-5 py-24">
      <div className="mx-auto max-w-[1240px]">
        <SectionTitle
          label="Pricing"
          title="Plans Built Around How You Grow"
          text="Straightforward options to help your team get the right technology support."
        />
        <div className="mb-9 flex items-center justify-center gap-3 text-sm">
          <span
            className={!yearly ? "font-bold text-slate-900" : "text-slate-400"}
          >
            Monthly
          </span>
          <button
            onClick={() => setYearly(!yearly)}
            aria-label="Toggle yearly billing"
            className={`h-6 w-11 rounded-full p-1 transition ${yearly ? "bg-blue-600" : "bg-slate-300"}`}
          >
            <span
              className={`block h-4 w-4 rounded-full bg-white transition ${yearly ? "translate-x-5" : ""}`}
            />
          </button>
          <span
            className={yearly ? "font-bold text-slate-900" : "text-slate-400"}
          >
            Yearly <b className="ml-1 text-teal-600">Save 15%</b>
          </span>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {plans.map(([name, desc, price, features], i) => (
            <div
              key={name as string}
              className={`rounded-xl border p-7 ${i === 1 ? "border-blue-500 shadow-xl shadow-blue-100" : "border-slate-200"}`}
            >
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                {name}
              </span>
              <p className="mt-3 min-h-12 text-sm leading-6 text-slate-500">
                {desc}
              </p>
              <p className="mt-5">
                <b className="text-4xl text-[#10162a]">
                  ${yearly ? Math.round((price as number) * 0.85) : price}
                </b>
                <span className="text-sm text-slate-400"> / month</span>
              </p>
              <a
                href="#contact"
                className={`mt-6 block rounded-md px-4 py-3 text-center text-sm font-bold ${i === 1 ? "bg-blue-600 text-white" : "border border-slate-300 text-slate-800"}`}
              >
                Choose {name}
              </a>
              <div className="mt-6 space-y-3 border-t pt-5">
                {(features as string[]).map((f) => (
                  <p key={f} className="text-sm text-slate-600">
                    <span className="mr-2 text-teal-500">✓</span>
                    {f}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
