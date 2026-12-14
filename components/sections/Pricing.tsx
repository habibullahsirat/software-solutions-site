"use client";
import { useState } from "react";
import { Check } from "lucide-react";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import Button from "../ui/Button";

type Plan = { name: string; blurb: string; price: number | null; features: string[]; popular?: boolean; cta: string };

const defaultPlans: Plan[] = [
  { name: "Starter", blurb: "For small teams getting started.", price: 49, cta: "Get Started", features: ["Up to 5 users", "Business-hours support", "Basic monitoring", "Monthly reports"] },
  { name: "Business", blurb: "For growing companies that need more.", price: 99, popular: true, cta: "Choose Business", features: ["Up to 50 users", "24/7 priority support", "Advanced monitoring", "Security assessments", "Dedicated account manager"] },
  { name: "Enterprise", blurb: "Tailored for complex organizations.", price: null, cta: "Contact Sales", features: ["Unlimited users", "Custom SLAs", "Dedicated engineering team", "Compliance & audit support"] },
];

export default function Pricing({ plans = defaultPlans, yearlyDiscount = 0.2 }: { plans?: Plan[]; yearlyDiscount?: number }) {
  const [yearly, setYearly] = useState(false);

  return (
    <section id="pricing" className="bg-white py-20">
      <Container>
        <SectionHeading eyebrow="Pricing" title="Plans Built Around How You Grow" description="Transparent pricing with no hidden fees. Scale up or down whenever you need." />
        <div className="mt-8 flex items-center justify-center gap-3 text-sm font-medium">
          <span className={yearly ? "text-slate-400" : "text-slate-900"}>Monthly</span>
          <button aria-label="Toggle billing" onClick={() => setYearly(!yearly)} className={`relative h-6 w-11 rounded-full transition-colors ${yearly ? "bg-blue-600" : "bg-slate-300"}`}>
            <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${yearly ? "left-[22px]" : "left-0.5"}`} />
          </button>
          <span className={yearly ? "text-slate-900" : "text-slate-400"}>Yearly <span className="ml-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-600">Save {yearlyDiscount * 100}%</span></span>
        </div>

        <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-3">
          {plans.map((p) => {
            const price = p.price === null ? null : yearly ? Math.round(p.price * (1 - yearlyDiscount)) : p.price;
            return (
              <div key={p.name} className={`relative flex flex-col rounded-2xl border p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${p.popular ? "border-blue-600 shadow-lg ring-1 ring-blue-600" : "border-slate-200"}`}>
                {p.popular && <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-blue-600 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">Most Popular</span>}
                <h3 className="text-lg font-bold text-slate-900">{p.name}</h3>
                <p className="mt-1 text-sm text-slate-500">{p.blurb}</p>
                <p className="mt-5 flex items-baseline gap-1">
                  {price === null ? <span className="text-4xl font-extrabold text-slate-900">Custom</span> : (<><span className="text-4xl font-extrabold text-slate-900">${price}</span><span className="text-sm text-slate-500">/user/mo</span></>)}
                </p>
                <ul className="mt-6 flex-1 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-slate-600"><Check className="h-4 w-4 text-blue-600" />{f}</li>
                  ))}
                </ul>
                <Button href="#contact" variant={p.popular ? "primary" : "outline"} className="mt-8 w-full">{p.cta}</Button>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
