"use client";

import { useState } from "react";
import Motion from "./motion";

const serviceItems = [
  [
    "01",
    "bi-diagram-3",
    "IT Consulting",
    "Senior-level guidance to align technology investments with your business goals.",
  ],
  [
    "02",
    "bi-code-slash",
    "Software Development",
    "Custom software engineered for scale, maintainability and long-term ownership.",
  ],
  [
    "03",
    "bi-window",
    "Web Development",
    "High-performance websites and web applications built to convert.",
  ],
  [
    "04",
    "bi-cloud",
    "Cloud Solutions",
    "Migration, architecture and ongoing management across AWS, Azure and GCP.",
  ],
  [
    "05",
    "bi-shield-check",
    "Cybersecurity",
    "Protect data, systems and people with layered, proactive defense.",
  ],
  [
    "06",
    "bi-cpu",
    "AI & Machine Learning",
    "Practical AI built into real workflows — not a science project.",
  ],
  [
    "07",
    "bi-arrow-repeat",
    "DevOps",
    "Faster, safer releases with CI/CD and infrastructure automation.",
  ],
  [
    "08",
    "bi-rocket-takeoff",
    "Digital Transformation",
    "Modernize legacy processes end to end, without disrupting the business.",
  ],
  [
    "09",
    "bi-headset",
    "Managed IT Services",
    "Reliable, proactive support that keeps your team productive.",
  ],
];

function Header() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const groups = [
    [
      "Home",
      [
        ["Home 01 — IT Solutions", "/"],
        ["Home 02 — Tech Company", "#"],
        ["Home 03 — Software Agency", "#"],
        ["Home 04 — Cybersecurity", "#"],
        ["Home 05 — AI & Automation", "#"],
      ],
    ],
    [
      "Services",
      [
        ["IT Consulting", "#services"],
        ["Software Development", "#services"],
        ["Cloud Solutions", "#services"],
        ["Cybersecurity", "#services"],
        ["AI & Machine Learning", "#services"],
        ["DevOps", "#services"],
      ],
    ],
    [
      "Solutions",
      [
        ["Cloud Solutions", "#industries"],
        ["Cybersecurity", "#industries"],
        ["AI & Automation", "#industries"],
      ],
    ],
    [
      "Industries",
      [
        ["Healthcare", "#industries"],
        ["Finance & Banking", "#industries"],
        ["Education", "#industries"],
      ],
    ],
    [
      "Company",
      [
        ["About Us", "#about"],
        ["Our Team", "#about"],
        ["Careers", "#contact"],
        ["Contact", "#contact"],
      ],
    ],
    [
      "Pages",
      [
        ["Case Studies", "#case-studies"],
        ["Pricing", "#pricing"],
        ["FAQ", "#faq"],
        ["Cost Estimator", "#estimator"],
      ],
    ],
    ["Blog", [["Latest Insights", "#blog"]]],
  ] as const;
  return (
    <>
      <div className="bg-[#0a0e1c] px-5 py-2 text-xs text-slate-300">
        <div className="mx-auto flex max-w-[1240px] justify-between">
          <span>IT solutions that move your business forward</span>
          <span className="hidden sm:block">
            ✉ hello@texvian.com&nbsp;&nbsp; · &nbsp;&nbsp;☎ +1 (800) 555-0199
          </span>
        </div>
      </div>
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between px-5 py-4">
          <a
            href="#"
            className="flex items-center gap-2 text-[25px] font-bold tracking-[-1.4px] text-[#0a0e1c]"
          >
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#2f5dff] text-lg text-white">
              T
            </span>
            texvian<span className="text-[#2f5dff]">.</span>
          </a>
          <nav className="hidden items-center gap-6 lg:flex">
            {groups.map(([name, links]) => (
              <div key={name} className="group relative py-2">
                <a
                  href={links[0][1]}
                  className="text-[13px] font-semibold text-slate-700 transition hover:text-[#2f5dff]"
                >
                  {name}
                  <span className="ml-1 text-[10px] text-slate-400">⌄</span>
                </a>
                <div className="invisible absolute left-0 top-full min-w-56 translate-y-2 rounded-xl border border-slate-100 bg-white p-2 opacity-0 shadow-xl transition group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  {links.map(([label, href]) => (
                    <a
                      key={label}
                      href={href}
                      className="block rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-blue-50 hover:text-blue-600"
                    >
                      {label}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </nav>
          <div className="hidden items-center gap-4 lg:flex">
            <a
              href="#faq"
              aria-label="Search"
              className="text-lg text-slate-500"
            >
              <i className="bi bi-search" />
            </a>
            <button
              onClick={() => setDark(!dark)}
              aria-label="Toggle theme"
              className="text-lg text-slate-500"
            >
              <i className={`bi ${dark ? "bi-sun" : "bi-moon-stars"}`} />
            </button>
            <a
              href="#contact"
              className="rounded-md bg-[#2f5dff] px-5 py-3 text-xs font-bold text-white shadow-lg shadow-blue-500/20"
            >
              Get a Quote <i className="bi bi-arrow-up-right ml-2" />
            </a>
          </div>
          <button
            className="rounded border px-3 py-2 text-xl lg:hidden"
            onClick={() => setOpen(!open)}
            aria-label="Toggle navigation"
          >
            ☰
          </button>
        </div>
        {open && (
          <div className="grid gap-1 border-t bg-white p-4 lg:hidden">
            {groups.map(([name, links]) => (
              <div key={name}>
                <a className="block py-2 font-semibold" href={links[0][1]}>
                  {name}
                </a>
                <div className="flex flex-wrap gap-2">
                  {links.map(([label, href]) => (
                    <a
                      key={label}
                      href={href}
                      className="rounded-full bg-slate-100 px-3 py-1 text-xs"
                    >
                      {label}
                    </a>
                  ))}
                </div>
              </div>
            ))}
            <a
              className="mt-2 rounded bg-blue-600 p-3 text-center font-bold text-white"
              href="#contact"
            >
              Get a Quote
            </a>
          </div>
        )}
      </header>
    </>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[.14em] text-[#2f5dff]">
      <span className="h-[2px] w-[18px] bg-[#2f5dff]" />
      {children}
    </span>
  );
}
function SectionTitle({
  label,
  title,
  text,
}: {
  label: string;
  title: string;
  text?: string;
}) {
  return (
    <div className="nx-reveal mx-auto mb-12 max-w-2xl text-center">
      <Eyebrow>{label}</Eyebrow>
      <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-1.3px] text-[#10162a] sm:text-[42px]">
        {title}
      </h2>
      {text && (
        <p className="mx-auto mt-4 max-w-xl text-[15px] leading-7 text-slate-500">
          {text}
        </p>
      )}
    </div>
  );
}

function Hero() {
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

function Clients() {
  return (
    <section className="border-y border-slate-100 bg-white px-5 py-11 text-center">
      <p className="text-[11px] font-bold uppercase tracking-[.16em] text-slate-400">
        Trusted by innovative companies worldwide
      </p>
      <div className="mx-auto mt-7 flex max-w-[1000px] flex-wrap items-center justify-around gap-6 text-xl font-bold tracking-tight text-slate-400">
        <span>◈ ASTRA</span>
        <span>◉ NEXORA</span>
        <span>◭ Vertex</span>
        <span>◈ FINOVA</span>
        <span>◉ cloudly</span>
        <span>◭ medix</span>
      </div>
    </section>
  );
}

function About() {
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

function Services() {
  return (
    <section id="services" className="bg-[#f6f8fb] px-5 py-24">
      <div className="mx-auto max-w-[1240px]">
        <SectionTitle
          label="What We Do"
          title="End-to-End IT & Technology Services"
          text="From strategy through implementation and ongoing support, we provide everything your business needs to thrive in a digital world."
        />
        <div className="nx-stagger grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {serviceItems.map(([n, icon, title, desc]) => (
            <a
              href="#contact"
              key={n}
              className="group rounded-xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-900/5"
            >
              <div className="flex items-center justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-blue-50 text-xl text-[#2f5dff] transition group-hover:bg-[#2f5dff] group-hover:text-white">
                  <i className={`bi ${icon}`} />
                </span>
                <span className="font-mono text-xs text-slate-300">{n}</span>
              </div>
              <h3 className="mt-5 text-lg font-bold text-[#10162a]">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-500">{desc}</p>
              <span className="mt-5 inline-block text-sm font-bold text-[#2f5dff]">
                Explore service{" "}
                <i className="bi bi-arrow-right ml-1 transition group-hover:ml-2" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Technology() {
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

function Why() {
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

function Industries() {
  const data = [
    [
      "♡",
      "Healthcare",
      "HIPAA-aware systems for providers, payers and health-tech platforms.",
    ],
    [
      "▤",
      "Finance & Banking",
      "Secure, compliant platforms for banks, lenders and fintechs.",
    ],
    [
      "▱",
      "Education",
      "Learning platforms and campus systems that scale with enrollment.",
    ],
    [
      "▣",
      "E-commerce",
      "Frictionless shopping experiences and resilient commerce platforms.",
    ],
    [
      "⚙",
      "Manufacturing",
      "Connected operations, smart factories and modern supply chains.",
    ],
    [
      "♧",
      "Professional Services",
      "Modern tools for teams serving clients at every scale.",
    ],
  ];
  return (
    <section id="industries" className="px-5 py-24">
      <div className="mx-auto max-w-[1240px]">
        <SectionTitle
          label="Industries We Serve"
          title="Built for Regulated, Complex Environments"
          text="We understand the unique challenges of your industry and build secure solutions designed for your world."
        />
        <div className="nx-stagger grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {data.map(([i, t, d]) => (
            <div
              key={t}
              className="flex gap-4 rounded-xl border border-slate-200 p-6 transition hover:border-blue-200 hover:shadow-lg"
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-teal-50 text-xl text-teal-600">
                {i}
              </span>
              <div>
                <h3 className="font-bold text-[#10162a]">{t}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">{d}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Process() {
  const items = [
    ["01", "Discover", "Understand goals, constraints and success metrics."],
    ["02", "Plan", "Scope, roadmap and technical architecture."],
    ["03", "Design", "Wireframes and UI/UX aligned to your brand."],
    ["04", "Build", "Agile engineering with regular demos and feedback."],
    ["05", "Launch", "Careful release, monitoring and team enablement."],
    ["06", "Grow", "Continuous improvement as your needs evolve."],
  ];
  return (
    <section className="bg-[#f6f8fb] px-5 py-24">
      <div className="mx-auto max-w-[1240px]">
        <SectionTitle
          label="How We Work"
          title="A Proven Delivery Process"
          text="Clear steps, shared ownership and no surprises from the first conversation to launch and beyond."
        />
        <div className="nx-stagger grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(([n, t, d]) => (
            <div
              key={n}
              className="rounded-xl border border-slate-200 bg-white p-6"
            >
              <span className="font-mono text-sm font-bold text-teal-500">
                STEP {n}
              </span>
              <h3 className="mt-4 text-xl font-bold text-[#10162a]">{t}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-500">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Cases() {
  const cases = [
    [
      "case-1.jpg",
      "Finance",
      "Astra Bank — Cloud Migration & Modernization",
      "Migrated a 40-branch banking platform to a secure multi-cloud architecture.",
    ],
    [
      "case-2.jpg",
      "Healthcare",
      "Medix Health — Patient Platform",
      "A connected platform built around secure, simpler patient experiences.",
    ],
    [
      "case-3.jpg",
      "SaaS",
      "Nexora — Product Modernization",
      "A faster, more resilient product platform ready for global growth.",
    ],
  ];
  return (
    <section id="case-studies" className="px-5 py-24">
      <div className="mx-auto max-w-[1240px]">
        <SectionTitle
          label="Case Studies"
          title="Real Projects, Real Results"
          text="See how thoughtful technology helps ambitious teams solve meaningful business challenges."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {cases.map(([image, tag, title, description]) => (
            <article
              key={title}
              className="overflow-hidden rounded-xl border border-slate-200 bg-white"
            >
              <img
                src={`/texvian/images/${image}`}
                alt=""
                className="h-52 w-full object-cover"
              />
              <div className="p-6">
                <span className="text-[10px] font-bold uppercase tracking-widest text-blue-600">
                  {tag}
                </span>
                <h3 className="mt-2 text-lg font-bold leading-snug text-[#10162a]">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  {description}
                </p>
                <a
                  href="#contact"
                  className="mt-4 inline-block text-sm font-bold text-blue-600"
                >
                  Read case study →
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Estimator() {
  const [step, setStep] = useState("Web Application");
  const options = [
    "Web Application",
    "Mobile App",
    "Cloud Migration",
    "Cybersecurity",
    "Custom Software",
  ];
  return (
    <section id="estimator" className="bg-[#0a0e1c] px-5 py-24 text-white">
      <div className="mx-auto grid max-w-[1100px] items-center gap-12 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <Eyebrow>Project Cost Estimator</Eyebrow>
          <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-[42px]">
            Get a Ballpark Estimate in Minutes
          </h2>
          <p className="mt-5 leading-7 text-slate-400">
            Tell us a little about what you’re building. We’ll help you plan a
            realistic path forward.
          </p>
          <div className="mt-8 flex gap-3">
            <span className="text-2xl text-teal-300">✓</span>
            <p className="text-sm leading-6 text-slate-400">
              Quick, no-obligation estimate
              <br />
              Tailored to your project needs
            </p>
          </div>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/[.06] p-6 sm:p-8">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold">Step 1 of 4</span>
            <span className="text-xs text-slate-400">Project type</span>
          </div>
          <div className="mt-3 h-1 rounded bg-white/10">
            <div className="h-1 w-1/4 rounded bg-[#4d74ff]" />
          </div>
          <p className="mt-6 text-sm text-slate-300">
            What kind of project do you have in mind?
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {options.map((opt) => (
              <button
                key={opt}
                onClick={() => setStep(opt)}
                className={`rounded-lg border p-4 text-left text-sm ${step === opt ? "border-blue-400 bg-blue-500/15 text-white" : "border-white/10 text-slate-300 hover:border-white/30"}`}
              >
                {step === opt ? "◉" : "○"}
                <span className="ml-3">{opt}</span>
              </button>
            ))}
          </div>
          <div className="mt-6 flex justify-end">
            <button className="rounded-md bg-blue-600 px-5 py-3 text-sm font-bold">
              Continue →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  const [yearly, setYearly] = useState(false);
  const plans = [
    [
      "Starter",
      "For small businesses and startups getting started with dedicated IT",
      99,
      [
        "Essential support",
        "Monthly system reviews",
        "Email support",
        "Core security monitoring",
      ],
    ],
    [
      "Growth",
      "For growing teams that need proactive technology partnership",
      249,
      [
        "Everything in Starter",
        "Priority support",
        "Cloud management",
        "Quarterly strategy sessions",
      ],
    ],
    [
      "Enterprise",
      "For complex environments that demand full coverage",
      499,
      [
        "Everything in Growth",
        "Dedicated engineering team",
        "24/7 response",
        "Custom integrations",
      ],
    ],
  ];
  return (
    <section id="pricing" className="px-5 py-24">
      <div className="mx-auto max-w-[1240px]">
        <SectionTitle
          label="Pricing"
          title="Plans Built Around How You Grow"
          text="Straightforward options to help your team get the right technology support."
        />
        <div className="mb-9 flex items-center justify-center gap-3 text-sm">
          <span
            className={!yearly ? "font-bold text-slate-900" : "text-slate-400"}
          >
            Monthly
          </span>
          <button
            onClick={() => setYearly(!yearly)}
            aria-label="Toggle yearly billing"
            className={`h-6 w-11 rounded-full p-1 transition ${yearly ? "bg-blue-600" : "bg-slate-300"}`}
          >
            <span
              className={`block h-4 w-4 rounded-full bg-white transition ${yearly ? "translate-x-5" : ""}`}
            />
          </button>
          <span
            className={yearly ? "font-bold text-slate-900" : "text-slate-400"}
          >
            Yearly <b className="ml-1 text-teal-600">Save 15%</b>
          </span>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {plans.map(([name, desc, price, features], i) => (
            <div
              key={name as string}
              className={`rounded-xl border p-7 ${i === 1 ? "border-blue-500 shadow-xl shadow-blue-100" : "border-slate-200"}`}
            >
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                {name}
              </span>
              <p className="mt-3 min-h-12 text-sm leading-6 text-slate-500">
                {desc}
              </p>
              <p className="mt-5">
                <b className="text-4xl text-[#10162a]">
                  ${yearly ? Math.round((price as number) * 0.85) : price}
                </b>
                <span className="text-sm text-slate-400"> / month</span>
              </p>
              <a
                href="#contact"
                className={`mt-6 block rounded-md px-4 py-3 text-center text-sm font-bold ${i === 1 ? "bg-blue-600 text-white" : "border border-slate-300 text-slate-800"}`}
              >
                Choose {name}
              </a>
              <div className="mt-6 space-y-3 border-t pt-5">
                {(features as string[]).map((f) => (
                  <p key={f} className="text-sm text-slate-600">
                    <span className="mr-2 text-teal-500">✓</span>
                    {f}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const quotes = [
    [
      "“Texvian helped us modernize our core platform without missing a beat. The team felt like an extension of ours from day one.”",
      "Sarah Mitchell",
      "CTO, Astra Bank",
    ],
    [
      "“Our cloud costs are down, deployment speed is up, and we finally have a partner who thinks ahead with us.”",
      "David Chen",
      "VP Engineering, Nexora",
    ],
    [
      "“Professional, thoughtful, and deeply skilled. They turned a complicated security program into a clear path forward.”",
      "Priya Natarajan",
      "CEO, Medix Health",
    ],
  ];
  return (
    <section className="bg-[#f6f8fb] px-5 py-24">
      <div className="mx-auto max-w-[1240px]">
        <SectionTitle
          label="Client Voices"
          title="Trusted by Teams Who Depend on Us"
          text="Our best measure of success is the trust our clients place in us."
        />
        <div className="grid gap-5 md:grid-cols-3">
          {quotes.map(([q, n, r]) => (
            <figure
              key={n}
              className="rounded-xl border border-slate-200 bg-white p-7"
            >
              <div className="text-sm tracking-widest text-amber-400">
                ★★★★★
              </div>
              <blockquote className="mt-5 min-h-28 text-[15px] leading-7 text-slate-600">
                {q}
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-5">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-blue-100 font-bold text-blue-600">
                  {n[0]}
                </span>
                <span>
                  <b className="block text-sm text-slate-800">{n}</b>
                  <small className="text-xs text-slate-400">{r}</small>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const [selected, setSelected] = useState(0);
  const qa = [
    [
      "What kinds of companies do you work with?",
      "We partner with ambitious teams of all sizes, across industries including healthcare, finance, education, SaaS and professional services.",
    ],
    [
      "Which cloud platforms do you support?",
      "We work primarily across AWS, Microsoft Azure and Google Cloud, and we're provider-agnostic — recommendations follow your needs.",
    ],
    [
      "How do you approach security?",
      "Security is part of every stage: architecture, development, operations and team practices. We align controls to your regulatory needs.",
    ],
    [
      "Can you work with our in-house engineering team?",
      "Absolutely. We often embed with internal teams, share knowledge and help establish practices that last beyond an engagement.",
    ],
    [
      "How do we get started?",
      "Tell us about your goals and constraints. We’ll set up a discovery conversation and map a practical path forward.",
    ],
  ];
  return (
    <section id="faq" className="px-5 py-24">
      <div className="mx-auto max-w-[850px]">
        <SectionTitle
          label="FAQ"
          title="Questions, Answered"
          text="A few things teams often ask before we get started."
        />
        <div className="space-y-3">
          {qa.map(([q, a], i) => (
            <div
              key={q}
              className="rounded-lg border border-slate-200 bg-white"
            >
              <button
                onClick={() => setSelected(selected === i ? -1 : i)}
                className="flex w-full items-center justify-between px-5 py-5 text-left text-sm font-bold text-[#10162a]"
              >
                {q}
                <span className="ml-4 text-lg text-blue-600">
                  {selected === i ? "−" : "+"}
                </span>
              </button>
              {selected === i && (
                <p className="border-t border-slate-100 px-5 py-4 text-sm leading-7 text-slate-500">
                  {a}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Blog() {
  const articles = [
    [
      "blog-1.jpg",
      "AI & Automation",
      "How AI Is Quietly Automating the Boring Parts of B2B Operations",
      "The highest-ROI AI projects aren't chatbots — they're the invoice workflows, data handoffs and repetitive tasks teams deal with every day.",
    ],
    [
      "blog-2.jpg",
      "Cloud",
      "5 Signs Your Cloud Migration Plan Needs a Second Look",
      "A clear migration plan keeps cost, security and business continuity in view.",
    ],
    [
      "blog-3.jpg",
      "Cybersecurity",
      "Cybersecurity Basics Every Growing Business Gets Wrong",
      "Build habits and systems that protect your people, data and customer trust.",
    ],
  ];
  return (
    <section id="blog" className="bg-[#f6f8fb] px-5 py-24">
      <div className="mx-auto max-w-[1240px]">
        <SectionTitle
          label="Latest Insights"
          title="Ideas Worth Reading Before Your Next Project"
          text="Practical perspectives on technology, security and building for what comes next."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {articles.map(([im, cat, title, desc]) => (
            <article
              key={title}
              className="overflow-hidden rounded-xl border border-slate-200 bg-white"
            >
              <img
                src={`/texvian/images/${im}`}
                alt=""
                className="h-52 w-full object-cover"
              />
              <div className="p-6">
                <span className="text-[10px] font-bold uppercase tracking-widest text-blue-600">
                  {cat}
                </span>
                <h3 className="mt-2 text-lg font-bold leading-snug text-[#10162a]">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">{desc}</p>
                <a
                  href="#contact"
                  className="mt-4 inline-block text-sm font-bold text-blue-600"
                >
                  Read article →
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section id="contact" className="px-5 py-20">
      <div className="mx-auto flex max-w-[1180px] flex-col items-start justify-between gap-7 rounded-2xl bg-gradient-to-r from-[#1f3fd6] to-[#2f5dff] px-8 py-12 text-white sm:px-12 md:flex-row md:items-center">
        <div>
          <span className="text-xs font-bold uppercase tracking-[.16em] text-blue-200">
            Let’s build what’s next
          </span>
          <h2 className="mt-3 max-w-xl text-3xl font-bold leading-tight sm:text-[38px]">
            Ready to turn your next big idea into reality?
          </h2>
          <p className="mt-3 text-sm text-blue-100">
            Tell us where you want to go. We’ll help you map the way.
          </p>
        </div>
        <a
          href="mailto:hello@texvian.com"
          className="shrink-0 rounded-md bg-white px-6 py-4 text-sm font-bold text-blue-700"
        >
          Talk to Our Team <span className="ml-3">↗</span>
        </a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#0a0e1c] px-5 pb-8 pt-16 text-slate-400">
      <div className="mx-auto grid max-w-[1240px] gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div>
          <a
            href="#"
            className="flex items-center gap-2 text-2xl font-bold text-white"
          >
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-blue-600">
              T
            </span>
            texvian.
          </a>
          <p className="mt-5 max-w-sm text-sm leading-7">
            Technology that moves your business forward. Your engineering
            partner for what comes next.
          </p>
          <p className="mt-4 text-sm">
            ✉ hello@texvian.com
            <br />☎ +1 (800) 555-0199
          </p>
        </div>
        {[
          [
            "Services",
            "IT Consulting",
            "Software Development",
            "Cloud Solutions",
            "Cybersecurity",
          ],
          ["Company", "About Us", "Our Team", "Careers", "Contact"],
          ["Resources", "Case Studies", "Insights", "Pricing", "FAQ"],
        ].map((group) => (
          <div key={group[0]}>
            <h3 className="mb-5 text-sm font-bold text-white">{group[0]}</h3>
            {group.slice(1).map((link) => (
              <a
                key={link}
                href="#"
                className="mb-3 block text-sm transition hover:text-white"
              >
                {link}
              </a>
            ))}
          </div>
        ))}
      </div>
      <div className="mx-auto mt-12 flex max-w-[1240px] flex-col justify-between gap-3 border-t border-white/10 pt-6 text-xs sm:flex-row">
        <span>© 2026 Texvian. All rights reserved.</span>
        <span>Privacy Policy&nbsp;&nbsp; · &nbsp;&nbsp;Terms of Service</span>
      </div>
    </footer>
  );
}

export default function TexvianHome() {
  return (
    <>
      <Motion />
      <Header />
      <main>
        <Hero />
        <Clients />
        <About />
        <Services />
        <Technology />
        <Why />
        <Industries />
        <Process />
        <Cases />
        <Estimator />
        <Pricing />
        <Testimonials />
        <FAQ />
        <Blog />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
