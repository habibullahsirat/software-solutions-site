"use client";
import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";

type Item = { q: string; a: string };

const defaultFaqs: Item[] = [
  { q: "How do you typically scope and price a project?", a: "We start with a discovery call, then provide a fixed-scope proposal or a time-and-materials estimate depending on how well-defined the work is." },
  { q: "How long does a typical project take?", a: "Most websites ship in 4–8 weeks. Larger platforms and migrations typically take 3–9 months, delivered in milestones." },
  { q: "Will we own the source code?", a: "Yes. You own all code, designs and documentation produced for your project." },
  { q: "How do you handle security during development?", a: "Security reviews, dependency scanning and secrets management are built into every sprint." },
  { q: "Can you integrate with our existing systems?", a: "Absolutely. We regularly integrate with ERPs, CRMs, legacy databases and third-party APIs." },
  { q: "What kind of ongoing support is included?", a: "Every project includes a warranty period, with optional managed support and SLAs afterwards." },
  { q: "Do you offer maintenance after launch?", a: "Yes — flexible maintenance plans covering updates, monitoring and enhancements." },
  { q: "Can you support complex compliance requirements?", a: "We have deep experience with HIPAA, SOC 2, ISO 27001, GDPR and PCI-DSS environments." },
];

export default function Faq({ items = defaultFaqs }: { items?: Item[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-white py-20">
      <Container className="max-w-3xl">
        <SectionHeading eyebrow="FAQ" title="Questions, Answered" description="Everything you need to know before getting started. Can't find it? Just ask." />
        <div className="mt-10 space-y-3">
          {items.map((it, i) => {
            const isOpen = open === i;
            return (
              <div key={it.q} className={`rounded-xl border transition-colors ${isOpen ? "border-blue-200 bg-blue-50/40" : "border-slate-200 bg-white"}`}>
                <button onClick={() => setOpen(isOpen ? null : i)} className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left" aria-expanded={isOpen}>
                  <span className="text-sm font-semibold text-slate-900">{it.q}</span>
                  {isOpen ? <Minus className="h-4 w-4 shrink-0 text-blue-600" /> : <Plus className="h-4 w-4 shrink-0 text-slate-400" />}
                </button>
                <div className={`grid transition-all duration-300 ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                  <div className="overflow-hidden"><p className="px-5 pb-5 text-sm leading-relaxed text-slate-500">{it.a}</p></div>
                </div>
              </div>
            );
          })}
        </div>
        <p className="mt-8 text-center text-sm text-slate-500">Still have questions? <a href="#contact" className="font-semibold text-blue-600">Get in touch</a></p>
      </Container>
    </section>
  );
}
