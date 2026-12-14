"use client";

import { useState } from "react";

export default function Header() {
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
