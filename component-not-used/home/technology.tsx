"use client";

import { Eyebrow, SectionTitle } from "./shared";

export default function Technology() {
  const names = [
    "AWS",
    "Microsoft Azure",
    "Google Cloud",
    "Kubernetes",
    "Docker",
    "React",
    "Node.js",
    "Python",
    "Terraform",
    "PostgreSQL",
    "GitHub",
    "Figma",
  ];
  return (
    <section className="px-5 py-24">
      <div className="mx-auto max-w-[1120px]">
        <SectionTitle
          label="Our Technology Stack"
          title="Built on Tools Engineering Teams Trust"
          text="We choose proven, modern technologies that fit your needs and help deliver dependable results."
        />
        <div className="flex flex-wrap justify-center gap-3">
          {names.map((name, i) => (
            <div
              key={name}
              className="flex min-w-40 items-center gap-3 rounded-lg border border-slate-200 bg-white px-4 py-4 shadow-sm"
            >
              <span className="grid h-9 w-9 place-items-center rounded-md bg-slate-50 font-mono text-sm font-bold text-blue-600">
                {
                  [
                    "λ",
                    "A",
                    "G",
                    "K",
                    "D",
                    "R",
                    "N",
                    "Py",
                    "Tf",
                    "Pg",
                    "GH",
                    "F",
                  ][i]
                }
              </span>
              <span className="text-sm font-semibold text-slate-700">
                {name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
