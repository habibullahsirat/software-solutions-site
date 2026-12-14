"use client";

import { Eyebrow, SectionTitle } from "./shared";

export default function About() {
  return (
    <section id="about" className="px-5 py-24">
      <div className="mx-auto grid max-w-[1180px] items-center gap-14 lg:grid-cols-2">
        <div className="relative">
          <img
            src="/texvian/images/about.jpg"
            alt="Technology team collaborating in a modern office"
            className="h-[430px] w-full rounded-2xl object-cover"
          />
          <div className="absolute -bottom-6 -right-4 rounded-xl bg-[#2f5dff] p-5 text-white shadow-xl sm:right-[-24px]">
            <b className="block text-3xl">15+</b>
            <span className="text-xs">Years of innovation</span>
          </div>
          <div className="absolute left-5 top-5 rounded-lg bg-white/90 px-4 py-3 text-xs font-bold text-slate-800 shadow">
            ✦ Engineering with purpose
          </div>
        </div>
        <div>
          <Eyebrow>About Texvian</Eyebrow>
          <h2 className="mt-4 text-3xl font-bold leading-tight tracking-[-1.3px] text-[#10162a] sm:text-[42px]">
            Engineering Partners for Ambitious Technology Teams
          </h2>
          <p className="mt-5 leading-7 text-slate-500">
            We’re a team of engineers, strategists and problem-solvers who
            believe technology should make business simpler, faster and more
            resilient. From first architecture decisions to long-term platform
            ownership, we work alongside your team at every step.
          </p>
          <div className="mt-7 grid grid-cols-2 gap-4">
            {[
              ["01", "Senior talent"],
              ["02", "Security first"],
              ["03", "Built to scale"],
              ["04", "True partnership"],
            ].map(([n, t]) => (
              <div key={n} className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-blue-50 text-xs font-bold text-blue-600">
                  {n}
                </span>
                <b className="text-sm text-slate-700">{t}</b>
              </div>
            ))}
          </div>
          <a
            href="#contact"
            className="mt-8 inline-flex rounded-md bg-[#2f5dff] px-5 py-3 text-sm font-bold text-white"
          >
            More About Us <span className="ml-3">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
