"use client";
import Image from "next/image";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import Button from "../ui/Button";

type Project = { title: string; text: string; cat: string; image: string; tags: string[]; stats: [string, string][] };

const defaultProjects: Project[] = [
  { title: "Meridian Bank — Cloud Migration", text: "Moved core banking workloads to a secure multi-region cloud.", cat: "Cloud", image: "/images/project-1.jpg", tags: ["AWS", "Terraform"], stats: [["40%", "Cost saved"], ["99.99%", "Uptime"]] },
  { title: "Vertex Logistics — Fleet Tracking Platform", text: "Real-time tracking and routing for 12,000+ vehicles.", cat: "Software", image: "/images/project-2.jpg", tags: ["Next.js", "Go"], stats: [["3x", "Faster routing"], ["12k", "Vehicles"]] },
  { title: "Northwind Retail — AI Demand Forecasting", text: "ML forecasting that cut overstock and stockouts.", cat: "AI", image: "/images/project-3.jpg", tags: ["Python", "ML"], stats: [["28%", "Less waste"], ["92%", "Accuracy"]] },
  { title: "Orbit Health — Patient Portal", text: "HIPAA-aligned portal serving 200k+ patients.", cat: "Web", image: "/images/project-4.jpg", tags: ["React", "Node.js"], stats: [["200k", "Patients"], ["4.8★", "App rating"]] },
  { title: "Helix Systems — Zero-Trust Security", text: "Rolled out zero-trust access across 40 offices.", cat: "Security", image: "/images/project-5.jpg", tags: ["Zero Trust", "SIEM"], stats: [["0", "Breaches"], ["-70%", "Incidents"]] },
  { title: "Axiom Group — Digital Transformation", text: "Replaced legacy systems with a unified platform.", cat: "Software", image: "/images/project-6.jpg", tags: ["Azure", ".NET"], stats: [["6mo", "Delivery"], ["35%", "Efficiency"]] },
];

export default function Projects({ projects = defaultProjects }: { projects?: Project[] }) {
  const cats = ["All Projects", ...Array.from(new Set(projects.map((p) => p.cat)))];
  const [active, setActive] = useState(cats[0]);
  const list = active === cats[0] ? projects : projects.filter((p) => p.cat === active);

  return (
    <section className="bg-white py-20">
      <Container>
        <SectionHeading eyebrow="Case Studies" title="Real Projects, Real Results" description="A sample of recent engagements across cloud, software, AI and security." />
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {cats.map((c) => (
            <button key={c} onClick={() => setActive(c)} className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${active === c ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}>{c}</button>
          ))}
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => (
            <article key={p.title} className="group overflow-hidden rounded-2xl border border-slate-100 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image src={p.image} alt={p.title} fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
                <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-semibold text-blue-600">{p.cat}</span>
              </div>
              <div className="p-5">
                <div className="flex flex-wrap gap-1.5">
                  {p.tags.map((t) => <span key={t} className="rounded bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-600">{t}</span>)}
                </div>
                <h3 className="mt-3 font-bold text-slate-900">{p.title}</h3>
                <p className="mt-1.5 text-sm text-slate-500">{p.text}</p>
                <div className="mt-4 flex gap-6 border-t border-slate-100 pt-4">
                  {p.stats.map(([v, l]) => (
                    <div key={l}><p className="text-lg font-extrabold text-blue-600">{v}</p><p className="text-[11px] text-slate-500">{l}</p></div>
                  ))}
                </div>
                <a href="#" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600">View case study <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></a>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-10 text-center"><Button href="#" variant="outline">View All Projects</Button></div>
      </Container>
    </section>
  );
}
