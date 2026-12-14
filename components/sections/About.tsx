import Image from "next/image";
import { Check } from "lucide-react";
import Container from "../ui/Container";
import Button from "../ui/Button";
import Reveal from "../ui/Reveal";

type Props = { image?: string };

const stats = [["15+", "Years"], ["500+", "Clients"], ["98%", "Retention"]];
const points = ["Enterprise-grade architecture", "Certified engineers & architects", "Transparent delivery & reporting", "Long-term partnership mindset"];

export default function About({ image = "/images/about.jpg" }: Props) {
  return (
    <section id="about" className="bg-white py-20">
      <Container className="grid items-center gap-14 lg:grid-cols-2">
        <Reveal from="left">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
            <Image src={image} alt="Our engineering team" fill className="object-cover transition-transform duration-700 hover:scale-105" />
            <div className="absolute bottom-5 left-5 rounded-xl bg-white/95 px-4 py-3 shadow-lg backdrop-blur">
              <p className="text-2xl font-extrabold text-blue-600">99.9%</p>
              <p className="text-xs text-slate-500">Uptime delivered</p>
            </div>
          </div>
        </Reveal>

        <Reveal from="right" delay={100}>
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-blue-600">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-500" /> About Texvian
          </span>
          <h2 className="mt-4 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">Engineering Partners for Ambitious Technology Teams</h2>
          <p className="mt-4 leading-relaxed text-slate-500">
            For over 15 years, Texvian has helped mid-market and enterprise teams plan, build and operate software, cloud and security platforms that scale with their ambitions.
          </p>
          <div className="mt-6 grid grid-cols-3 gap-4">
            {stats.map(([v, l]) => (
              <div key={l} className="rounded-xl border border-slate-100 p-4 text-center">
                <p className="text-2xl font-extrabold text-slate-900">{v}</p>
                <p className="text-xs text-slate-500">{l}</p>
              </div>
            ))}
          </div>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {points.map((p) => (
              <li key={p} className="flex items-start gap-2 text-sm text-slate-700">
                <Check className="mt-0.5 h-4 w-4 shrink-0 rounded-full bg-blue-600 p-0.5 text-white" /> {p}
              </li>
            ))}
          </ul>
          <Button href="#" className="mt-8">Meet the Team</Button>
        </Reveal>
      </Container>
    </section>
  );
}
