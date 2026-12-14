import Image from "next/image";
import Link from "next/link";
import { Send, ShieldCheck } from "lucide-react";
import Container from "../ui/Container";
import SocialIcon from "../ui/SocialIcons";

type Column = { title: string; links: { label: string; href: string }[] };

const defaultColumns: Column[] = [
  { title: "Company", links: ["About Us", "Careers", "Our Team", "Case Studies", "Blog"].map((l) => ({ label: l, href: "#" })) },
  { title: "Services", links: ["IT Consulting", "Software Development", "Web Development", "Cloud Solutions", "Cybersecurity"].map((l) => ({ label: l, href: "#" })) },
  { title: "Solutions", links: ["Managed IT", "Digital Transformation", "AI & Automation", "DevOps"].map((l) => ({ label: l, href: "#" })) },
  { title: "Industries", links: ["Healthcare", "Finance", "Education", "E-commerce", "Logistics"].map((l) => ({ label: l, href: "#" })) },
  { title: "Technologies", links: ["React", "Node.js", "AWS", "Azure", "Kubernetes"].map((l) => ({ label: l, href: "#" })) },
];

export default function Footer({ columns = defaultColumns, mapImage = "/images/map.jpg" }: { columns?: Column[]; mapImage?: string }) {
  return (
    <footer className="bg-[#070b17] text-slate-400">
      <Container className="grid gap-10 py-16 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <Link href="/" className="flex items-center gap-2 text-lg font-extrabold tracking-wide text-white">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600"><ShieldCheck className="h-5 w-5" /></span> TEXVIAN
          </Link>
          <p className="mt-4 text-sm leading-relaxed">IT &amp; technology partner for ambitious teams — software, cloud, security and managed services.</p>
          <div className="mt-5 flex gap-3">
            {(["facebook", "twitter", "linkedin", "instagram"] as const).map((n) => (
              <a key={n} href="#" aria-label={n} className="flex h-8 w-8 items-center justify-center rounded-full bg-white/5 transition-colors hover:bg-blue-600 hover:text-white"><SocialIcon name={n} className="h-3.5 w-3.5" /></a>
            ))}
          </div>
          <form className="mt-6 flex overflow-hidden rounded-lg border border-white/10 bg-white/5">
            <input type="email" placeholder="Your email" className="w-full bg-transparent px-3 py-2 text-sm text-white outline-none placeholder:text-slate-500" />
            <button type="submit" aria-label="Subscribe" className="bg-blue-600 px-3 text-white hover:bg-blue-700"><Send className="h-4 w-4" /></button>
          </form>
        </div>

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-6 lg:grid-cols-5">
          {columns.map((c) => (
            <div key={c.title}>
              <h4 className="text-sm font-bold text-white">{c.title}</h4>
              <ul className="mt-4 space-y-2.5 text-sm">
                {c.links.map((l) => <li key={l.label}><Link href={l.href} className="transition-colors hover:text-white">{l.label}</Link></li>)}
              </ul>
            </div>
          ))}
        </div>

        <div className="lg:col-span-3">
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-white/10">
            <Image src={mapImage} alt="Office location map" fill className="object-cover opacity-90" />
          </div>
          <p className="mt-3 text-xs">245 Market Street, San Francisco, CA</p>
        </div>
      </Container>
      <div className="border-t border-white/5">
        <Container className="flex flex-col items-center justify-between gap-2 py-5 text-xs sm:flex-row">
          <p>© {new Date().getFullYear()} Texvian. All rights reserved.</p>
          <div className="flex gap-5"><a href="#" className="hover:text-white">Privacy Policy</a><a href="#" className="hover:text-white">Terms of Service</a></div>
        </Container>
      </div>
    </footer>
  );
}
