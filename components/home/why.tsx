"use client";

import { Eyebrow, SectionTitle } from "./shared";

export default function Why() {
  return (
    <section className="bg-[#f6f8fb] px-5 py-24">
      <div className="mx-auto grid max-w-[1180px] items-center gap-14 lg:grid-cols-2">
        <div>
          <Eyebrow>Why Choose Texvian</Eyebrow>
          <h2 className="mt-4 text-3xl font-bold leading-tight tracking-[-1.3px] text-[#10162a] sm:text-[42px]">
            A Technology Partner That Actually Gets It
          </h2>
          <p className="mt-5 leading-7 text-slate-500">
            Good technology is built on trust, clear communication and teams
            that take ownership. We bring deep engineering skill and practical
            thinking to every engagement.
          </p>
          <div className="mt-7 space-y-4">
            {[
              [
                "✦",
                "Senior engineers and architects, not a rotating bench of juniors.",
              ],
              ["⬡", "Security, reliability and privacy embedded from day one."],
              ["↗", "Transparent delivery with measurable business outcomes."],
              ["◉", "A genuine extension of your team, from kickoff onward."],
            ].map(([i, t]) => (
              <div
                key={t}
                className="flex gap-4 rounded-lg border border-slate-200 bg-white p-4"
              >
                <span className="text-xl text-blue-600">{i}</span>
                <span className="text-sm leading-6 text-slate-600">{t}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="relative">
          <img
            src="/texvian/images/choose.jpg"
            alt="Texvian technology team working together"
            className="h-[470px] w-full rounded-2xl object-cover"
          />
          <div className="absolute bottom-5 left-5 rounded-xl bg-white p-5 shadow-xl">
            <div className="text-3xl font-bold text-blue-600">98%</div>
            <div className="text-xs text-slate-500">Client retention</div>
          </div>
        </div>
      </div>
    </section>
  );
}
