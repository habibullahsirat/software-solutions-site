"use client";

import { Eyebrow, SectionTitle } from "./shared";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#fbfcff] px-5 pb-14 pt-14 sm:pt-20">
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "radial-gradient(circle at 80% 10%,#e5eaff 0,transparent 27%),radial-gradient(circle at 12% 90%,#d9f9f4 0,transparent 24%),linear-gradient(#e9edf6 1px,transparent 1px),linear-gradient(90deg,#e9edf6 1px,transparent 1px)",
          backgroundSize: "auto,auto,56px 56px,56px 56px",
          maskImage:
            "radial-gradient(ellipse 90% 70% at 50% 20%,#000,transparent 75%)",
        }}
      />
      <div className="relative mx-auto grid max-w-[1240px] items-center gap-14 lg:grid-cols-2">
        <div className="nx-reveal is-revealed">
          <Eyebrow>IT &amp; Technology Solutions</Eyebrow>
          <h1 className="mt-5 max-w-[620px] text-[44px] font-semibold leading-[1.09] tracking-[-2.4px] text-[#0a0e1c] sm:text-[58px]">
            Transform Businesses With{" "}
            <span className="bg-gradient-to-r from-[#2f5dff] to-[#14c8b4] bg-clip-text text-transparent">
              Next-Generation
            </span>{" "}
            Technology Solutions.
          </h1>
          <p className="mt-6 max-w-[520px] text-[17px] leading-8 text-slate-500">
            We help ambitious companies modernize infrastructure, ship secure
            software faster, and turn technology into a genuine competitive
            advantage.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="#contact"
              className="rounded-md bg-[#2f5dff] px-6 py-4 text-sm font-bold text-white shadow-lg shadow-blue-500/25"
            >
              Get Started <span className="ml-3">→</span>
            </a>
            <a
              href="#services"
              className="rounded-md border border-slate-300 bg-white px-6 py-4 text-sm font-bold text-[#10162a]"
            >
              Explore Services
            </a>
          </div>
          <div className="mt-7 flex flex-wrap gap-2 text-[11px] font-medium text-slate-600">
            <span className="rounded border border-slate-200 bg-white/80 px-3 py-2">
              <i className="bi bi-patch-check mr-1 text-blue-600" />
              ISO 27001 Certified
            </span>
            <span className="rounded border border-slate-200 bg-white/80 px-3 py-2">
              <i className="bi bi-shield-lock mr-1 text-blue-600" />
              SOC 2 Compliant
            </span>
            <span className="rounded border border-slate-200 bg-white/80 px-3 py-2">
              <i className="bi bi-people mr-1 text-blue-600" />
              Trusted by 200+ businesses
            </span>
          </div>
        </div>
        <div
          className="nx-reveal relative mx-auto w-full max-w-[570px] px-3 py-6"
          style={{ transitionDelay: "120ms" }}
        >
          <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-[0_30px_90px_-38px_rgba(29,58,140,.32)]">
            <div className="flex items-center gap-1.5 rounded-t-xl bg-[#11182a] px-4 py-3">
              <i className="h-2 w-2 rounded-full bg-red-400" />
              <i className="h-2 w-2 rounded-full bg-amber-300" />
              <i className="h-2 w-2 rounded-full bg-emerald-400" />
              <span className="ml-3 font-mono text-[10px] text-slate-400">
                Texvian-ops-console
              </span>
              <span className="ml-auto text-[10px] text-emerald-300">
                ● All systems operational
              </span>
            </div>
            <div className="rounded-b-xl bg-[#0c1222] p-5 text-white sm:p-7">
              <div className="mb-2 flex justify-between text-xs text-slate-400">
                <span>System Uptime</span>
                <strong className="text-emerald-300">99.98%</strong>
              </div>
              <svg viewBox="0 0 480 110" className="h-28 w-full">
                <defs>
                  <linearGradient id="fill" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0" stopColor="#2f5dff" stopOpacity=".4" />
                    <stop offset="1" stopColor="#2f5dff" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 80L40 72 80 76 120 54 160 59 200 38 240 47 280 29 320 38 360 20 400 28 440 10 480 14V110H0Z"
                  fill="url(#fill)"
                />
                <path
                  d="M0 80L40 72 80 76 120 54 160 59 200 38 240 47 280 29 320 38 360 20 400 28 440 10 480 14"
                  fill="none"
                  stroke="#6585ff"
                  strokeWidth="3"
                />
              </svg>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {[
                  ["1,204", "Threats Blocked / mo"],
                  ["328", "Active Servers Managed"],
                  ["99.9%", "Uptime Guaranteed"],
                  ["15m", "Average Response Time"],
                  ["24/7", "Live Expert Support"],
                  ["500+", "Enterprise Clients"],
                ].map(([v, l]) => (
                  <div
                    key={l}
                    className="rounded-lg border border-white/10 bg-white/[.045] p-3"
                  >
                    <b className="block text-lg text-white">{v}</b>
                    <span className="text-[9px] text-slate-400">{l}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <span className="nx-float absolute -left-4 top-[20%] rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-lg">
            <i className="bi bi-cloud-check mr-1 text-blue-600" />
            Cloud Native
          </span>
          <span className="nx-float-delay absolute -right-1 top-[44%] rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-lg">
            <i className="bi bi-shield-check mr-1 text-blue-600" />
            SOC 2 Compliant
          </span>
          <span className="nx-float absolute bottom-0 left-[15%] rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-lg">
            <i className="bi bi-lightning-charge mr-1 text-blue-600" />
            99.9% Uptime
          </span>
        </div>
      </div>
      <div className="relative mx-auto mt-14 grid max-w-[1080px] grid-cols-2 gap-y-6 border-t border-slate-200 pt-7 text-center sm:grid-cols-4">
        {[
          ["250+", "Projects Delivered"],
          ["98%", "Client Retention"],
          ["15+", "Years of Experience"],
          ["24/7", "Support & Monitoring"],
        ].map(([n, t]) => (
          <div key={t}>
            <b className="block text-3xl font-bold tracking-tight text-[#10162a]">
              {n}
            </b>
            <span className="mt-1 block text-xs text-slate-500">{t}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
