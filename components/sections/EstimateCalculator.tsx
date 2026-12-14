"use client";
import { useState } from "react";
import { ArrowRight, Cloud, Globe, LucideIcon, Smartphone, Cpu } from "lucide-react";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import Button from "../ui/Button";

type Option = { id: string; title: string; sub: string; icon: LucideIcon; range: string; timeline: string };

const defaultOptions: Option[] = [
  { id: "web", title: "Website", sub: "Marketing site or portal", icon: Globe, range: "$8k – $25k", timeline: "4 – 8 weeks" },
  { id: "app", title: "Mobile App", sub: "iOS and Android", icon: Smartphone, range: "$25k – $80k", timeline: "3 – 5 months" },
  { id: "cloud", title: "Cloud Migration", sub: "Move & optimize", icon: Cloud, range: "$15k – $60k", timeline: "2 – 4 months" },
  { id: "ent", title: "Enterprise Software", sub: "Custom platform", icon: Cpu, range: "$60k – $250k", timeline: "6 – 12 months" },
];

export default function EstimateCalculator({ options = defaultOptions }: { options?: Option[] }) {
  const [selected, setSelected] = useState<string | null>(null);
  const current = options.find((o) => o.id === selected);

  return (
    <section id="estimate" className="bg-slate-50/70 py-20">
      <Container>
        <SectionHeading eyebrow="Project Estimator" title="Get a Ballpark Estimate in Minutes" description="Answer a few quick questions and see a realistic range for your project." />
        <div className="mt-12 grid overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm lg:grid-cols-5">
          <div className="p-6 sm:p-8 lg:col-span-3">
            <p className="text-xs font-semibold text-blue-600">Step 1 of 3</p>
            <h3 className="mt-1 text-xl font-bold text-slate-900">What are we building?</h3>
            <p className="mt-1 text-sm text-slate-500">Choose the option that best describes your project.</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {options.map((o) => {
                const Icon = o.icon;
                const on = selected === o.id;
                return (
                  <button key={o.id} onClick={() => setSelected(o.id)} className={`flex items-center gap-3 rounded-xl border p-4 text-left transition-all duration-200 ${on ? "border-blue-600 bg-blue-50 ring-2 ring-blue-100" : "border-slate-200 hover:border-blue-300"}`}>
                    <span className={`flex h-10 w-10 items-center justify-center rounded-lg ${on ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-600"}`}><Icon className="h-5 w-5" /></span>
                    <span><span className="block text-sm font-bold text-slate-900">{o.title}</span><span className="block text-xs text-slate-500">{o.sub}</span></span>
                  </button>
                );
              })}
            </div>
            <div className="mt-6 flex items-center justify-between">
              <button className="text-sm text-slate-400" disabled>Back</button>
              <Button href="#contact" className={current ? "" : "pointer-events-none opacity-50"}>Next <ArrowRight className="h-4 w-4" /></Button>
            </div>
          </div>

          <div className="bg-[#0b1020] p-6 text-white sm:p-8 lg:col-span-2">
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-300">Your Estimate</p>
            {current ? (
              <>
                <h3 className="mt-3 text-xl font-bold">{current.title}</h3>
                <dl className="mt-6 space-y-4 text-sm">
                  <div className="flex justify-between border-b border-white/10 pb-3"><dt className="text-slate-400">Estimated range</dt><dd className="font-bold">{current.range}</dd></div>
                  <div className="flex justify-between border-b border-white/10 pb-3"><dt className="text-slate-400">Timeline</dt><dd className="font-bold">{current.timeline}</dd></div>
                </dl>
                <p className="mt-6 text-xs text-slate-400">Ballpark only — final pricing depends on scope and requirements.</p>
              </>
            ) : (
              <>
                <h3 className="mt-3 text-xl font-bold">Select options to begin</h3>
                <p className="mt-2 text-sm text-slate-400">Your estimated range and timeline will appear here.</p>
              </>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
