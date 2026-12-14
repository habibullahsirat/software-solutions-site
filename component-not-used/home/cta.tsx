"use client";



export default function CTA() {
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
