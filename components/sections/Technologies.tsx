"use client";
import { useState } from "react";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";

type Tool = { name: string; cat: string };

const defaultTools: Tool[] = [
  { name: "React", cat: "Frontend" }, { name: "Next.js", cat: "Frontend" }, { name: "Angular", cat: "Frontend" }, { name: "TypeScript", cat: "Frontend" },
  { name: "Node.js", cat: "Backend" }, { name: "Python", cat: "Backend" }, { name: "Go", cat: "Backend" }, { name: ".NET", cat: "Backend" },
  { name: "AWS", cat: "Cloud" }, { name: "Azure", cat: "Cloud" }, { name: "GCP", cat: "Cloud" }, { name: "Docker", cat: "DevOps" },
  { name: "Kubernetes", cat: "DevOps" }, { name: "Terraform", cat: "DevOps" }, { name: "PostgreSQL", cat: "Data" }, { name: "MongoDB", cat: "Data" },
];

export default function Technologies({ tools = defaultTools }: { tools?: Tool[] }) {
  const cats = ["All", ...Array.from(new Set(tools.map((t) => t.cat)))];
  const [active, setActive] = useState("All");
  const list = active === "All" ? tools : tools.filter((t) => t.cat === active);

  return (
    <section id="technologies" className="bg-white py-20">
      <Container>
        <SectionHeading eyebrow="Technologies" title="Built on Tools Engineering Teams Trust" description="We pair proven, battle-tested technologies with the right approach for every engagement." />
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {cats.map((c) => (
            <button key={c} onClick={() => setActive(c)} className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${active === c ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}>{c}</button>
          ))}
        </div>
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
          {list.map((t) => (
            <div key={t.name} className="flex flex-col items-center gap-3 rounded-xl border border-slate-100 bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg">
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-sm font-extrabold text-blue-600">{t.name.slice(0, 2)}</span>
              <span className="text-xs font-medium text-slate-700">{t.name}</span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
