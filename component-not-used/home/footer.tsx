"use client";



export default function Footer() {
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
