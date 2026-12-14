import Image from "next/image";
import { Check, Star } from "lucide-react";
import Container from "../ui/Container";
import Button from "../ui/Button";
import Reveal from "../ui/Reveal";

const defaultPoints = [
  { title: "Experienced Technical Leadership", text: "Senior architects guide every engagement from day one." },
  { title: "Enterprise-Ready Security", text: "Security and compliance built into every layer." },
  { title: "Agile, Predictable Delivery", text: "Short iterations, clear milestones, no surprises." },
  { title: "Transparent Communication", text: "Direct access to the team and real-time project visibility." },
];

export default function WhyChooseUs({ image = "/images/why-us.jpg", points = defaultPoints }: { image?: string; points?: typeof defaultPoints }) {
  return (
    <section className="bg-slate-50/70 py-20">
      <Container className="grid items-center gap-14 lg:grid-cols-2">
        <Reveal from="left">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
            <Image src={image} alt="Technology partner" fill className="object-cover" />
            <div className="absolute bottom-5 left-5 flex items-center gap-3 rounded-xl bg-white/95 px-4 py-3 shadow-lg">
              <div>
                <p className="text-xl font-extrabold text-slate-900">4.9/5</p>
                <div className="flex text-amber-400">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-3 w-3 fill-current" />)}</div>
              </div>
              <p className="text-xs text-slate-500">Client rating</p>
            </div>
          </div>
        </Reveal>
        <Reveal from="right" delay={100}>
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-blue-600">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-500" /> Why Choose Us
          </span>
          <h2 className="mt-4 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">A Technology Partner That Actually Delivers</h2>
          <p className="mt-4 leading-relaxed text-slate-500">Plenty of vendors promise outcomes. We commit to them, in writing, and measure ourselves against the same metrics you do.</p>
          <ul className="mt-6 space-y-4">
            {points.map((p) => (
              <li key={p.title} className="flex gap-3">
                <Check className="mt-0.5 h-5 w-5 shrink-0 rounded-full bg-blue-600 p-1 text-white" />
                <div>
                  <p className="text-sm font-bold text-slate-900">{p.title}</p>
                  <p className="text-sm text-slate-500">{p.text}</p>
                </div>
              </li>
            ))}
          </ul>
          <Button href="#" className="mt-8">Talk to an Expert</Button>
        </Reveal>
      </Container>
    </section>
  );
}
