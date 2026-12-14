"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, ShieldCheck, X } from "lucide-react";
import Container from "../ui/Container";
import Button from "../ui/Button";

type NavItem = { label: string; href: string; children?: { label: string; href: string }[] };

const defaultItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "#services", children: [{ label: "IT Consulting", href: "#" }, { label: "Cloud Solutions", href: "#" }, { label: "Cybersecurity", href: "#" }] },
  { label: "Solutions", href: "#solutions", children: [{ label: "Managed IT", href: "#" }, { label: "Digital Transformation", href: "#" }] },
  { label: "Industries", href: "#industries" },
  { label: "Technologies", href: "#technologies" },
  { label: "Company", href: "#about" },
  { label: "Pages", href: "#", children: [{ label: "Pricing", href: "#pricing" }, { label: "FAQ", href: "#faq" }] },
  { label: "Blog", href: "#blog" },
];

export default function Navbar({ items = defaultItems }: { items?: NavItem[] }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 w-full bg-white/90 backdrop-blur transition-shadow duration-300 ${scrolled ? "shadow-md" : "border-b border-slate-100"}`}>
      <Container className="flex h-[72px] items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-lg font-extrabold tracking-wide text-slate-900">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white"><ShieldCheck className="h-5 w-5" /></span>
          TEXVIAN
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {items.map((item) => (
            <div key={item.label} className="group relative">
              <Link href={item.href} className="flex items-center gap-1 py-6 text-sm font-medium text-slate-700 transition-colors hover:text-blue-600">
                {item.label}
                {item.children && <ChevronDown className="h-3.5 w-3.5 transition-transform group-hover:rotate-180" />}
              </Link>
              {item.children && (
                <div className="invisible absolute left-0 top-full w-52 translate-y-2 rounded-xl border border-slate-100 bg-white p-2 opacity-0 shadow-xl transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  {item.children.map((c) => (
                    <Link key={c.label} href={c.href} className="block rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-blue-50 hover:text-blue-600">{c.label}</Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button href="#estimate" className="hidden sm:inline-flex">Get a Quote</Button>
          <button aria-label="Toggle menu" onClick={() => setOpen(!open)} className="rounded-lg p-2 text-slate-800 lg:hidden">
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </Container>

      <div className={`overflow-hidden border-t border-slate-100 bg-white transition-all duration-300 lg:hidden ${open ? "max-h-[480px]" : "max-h-0 border-t-0"}`}>
        <Container className="flex flex-col py-3">
          {items.map((item) => (
            <Link key={item.label} href={item.href} onClick={() => setOpen(false)} className="border-b border-slate-50 py-3 text-sm font-medium text-slate-700">{item.label}</Link>
          ))}
          <Button href="#estimate" className="mt-4">Get a Quote</Button>
        </Container>
      </div>
    </header>
  );
}
