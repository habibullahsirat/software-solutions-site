import { ArrowRight, ShieldCheck, Zap } from "lucide-react";
import Container from "../ui/Container";
import Button from "../ui/Button";
import Reveal from "../ui/Reveal";

type Stat = { value: string; label: string };

const defaultStats: Stat[] = [
  { value: "250+", label: "Projects Delivered" },
  { value: "98%", label: "Client Satisfaction" },
  { value: "15+", label: "Years Experience" },
  { value: "24/7", label: "Support & Monitoring" },
];

export default function Hero({ stats = defaultStats }: { stats?: Stat[] }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-blue-50/70 via-white to-white pt-16 sm:pt-20">
      <div className="pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-blue-200/30 blur-3xl" />
      <Container className="relative grid items-center gap-12 lg:grid-cols-2">
        <Reveal from="left">
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-blue-600">
            <Zap className="h-3.5 w-3.5" /> IT &amp; Technology Solutions
          </span>
          <h1 className="mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight text-slate-900 sm:text-5xl lg:text-[56px]">
            Technology That Moves Your Business <span className="text-blue-600">Forward</span>
          </h1>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-slate-500">
            We help ambitious companies modernize infrastructure, ship reliable software faster, and turn technology into a competitive advantage.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="#estimate">Get Started <ArrowRight className="h-4 w-4" /></Button>
            <Button href="#services" variant="outline">Explore Services</Button>
          </div>
          <div className="mt-8 flex flex-wrap gap-5 text-xs font-medium text-slate-500">
            {["ISO 27001 Certified", "SOC 2 Compliant", "99.9% Uptime SLA"].map((t) => (
              <span key={t} className="flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-blue-600" />{t}</span>
            ))}
          </div>
        </Reveal>

        <Reveal from="right" delay={150}>
          <div className="relative mx-auto max-w-[520px] rounded-2xl border border-slate-100 bg-white p-5 shadow-[0_30px_60px_-20px_rgba(15,23,42,0.25)]">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span className="font-semibold text-slate-800">Infrastructure Overview</span>
              <span className="rounded-full bg-emerald-50 px-2 py-0.5 font-semibold text-emerald-600">● Live</span>
            </div>
            <svg viewBox="0 0 400 130" className="mt-4 h-36 w-full">
              <defs>
                <linearGradient id="heroArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#2563eb" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d="M0 100 C40 90 60 60 100 70 S160 100 200 60 S280 20 320 40 S380 10 400 20 V130 H0Z" fill="url(#heroArea)" />
              <path d="M0 100 C40 90 60 60 100 70 S160 100 200 60 S280 20 320 40 S380 10 400 20" fill="none" stroke="#2563eb" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
            <div className="mt-4 grid grid-cols-3 gap-3">
              {[["1,254", "Requests/s"], ["99.9%", "Uptime"], ["328", "Threats Blocked"]].map(([v, l]) => (
                <div key={l} className="rounded-xl bg-slate-50 p-3">
                  <p className="text-lg font-bold text-slate-900">{v}</p>
                  <p className="text-[11px] text-slate-500">{l}</p>
                </div>
              ))}
            </div>
            <div className="absolute -bottom-5 -left-4 hidden animate-bounce rounded-xl border border-slate-100 bg-white px-4 py-3 shadow-lg [animation-duration:3s] sm:block">
              <p className="text-xs text-slate-500">Support</p>
              <p className="text-sm font-bold text-slate-900">24/7 Monitoring</p>
            </div>
          </div>
        </Reveal>
      </Container>

      <Container className="relative mt-20">
        <div className="grid grid-cols-2 gap-6 border-t border-slate-100 py-10 text-center md:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 100}>
              <p className="text-3xl font-extrabold text-slate-900">{s.value}</p>
              <p className="mt-1 text-xs text-slate-500">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
