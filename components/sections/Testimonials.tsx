import { Star } from "lucide-react";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";

type Testimonial = { quote: string; name: string; role: string };

const defaultItems: Testimonial[] = [
  { quote: "Texvian modernized our infrastructure without a single minute of downtime. Their team felt like an extension of ours.", name: "Rachel Moore", role: "CTO, Meridian Bank" },
  { quote: "Clear communication, senior engineers and delivery on schedule. We have worked with them on three projects now.", name: "Daniel Ortiz", role: "VP Engineering, Vertex Logistics" },
  { quote: "Their security assessment uncovered risks we had missed for years. Highly recommended for regulated industries.", name: "Priya Nair", role: "CISO, Helix Systems" },
];

export default function Testimonials({ items = defaultItems }: { items?: Testimonial[] }) {
  return (
    <section className="bg-slate-50/70 py-20">
      <Container>
        <SectionHeading eyebrow="Testimonials" title="Trusted by Teams Who Depend on Us" description="Real feedback from the people we partner with every day." />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {items.map((t, i) => (
            <Reveal key={t.name} delay={i * 120}>
              <figure className="flex h-full flex-col rounded-2xl border border-slate-100 bg-white p-6 transition-shadow duration-300 hover:shadow-xl">
                <div className="flex text-amber-400">{Array.from({ length: 5 }).map((_, k) => <Star key={k} className="h-4 w-4 fill-current" />)}</div>
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-slate-600">“{t.quote}”</blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">{t.name.split(" ").map((n) => n[0]).join("")}</span>
                  <span><span className="block text-sm font-bold text-slate-900">{t.name}</span><span className="block text-xs text-slate-500">{t.role}</span></span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
