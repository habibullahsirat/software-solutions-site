import { ClipboardList, FlaskConical, Headphones, Code2, PenTool, Search, LucideIcon } from "lucide-react";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";

type Step = { title: string; text: string; icon: LucideIcon };

const defaultSteps: Step[] = [
  { title: "Discover", text: "Understand goals, users and constraints.", icon: Search },
  { title: "Plan", text: "Define scope, roadmap and success metrics.", icon: ClipboardList },
  { title: "Design", text: "Craft architecture and user experience.", icon: PenTool },
  { title: "Develop", text: "Build iteratively with continuous feedback.", icon: Code2 },
  { title: "Test", text: "Automated and manual QA at every stage.", icon: FlaskConical },
  { title: "Launch & Support", text: "Deploy, monitor and keep improving.", icon: Headphones },
];

export default function Process({ steps = defaultSteps }: { steps?: Step[] }) {
  return (
    <section className="bg-slate-50/70 py-20">
      <Container>
        <SectionHeading eyebrow="How We Work" title="A Proven Delivery Process" description="Six clear stages that keep every project predictable, transparent and on track." />
        <div className="relative mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-6">
          <div className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-blue-200 to-transparent lg:block" />
          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <Reveal key={s.title} delay={i * 100} className="relative text-center">
                <span className="relative mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-blue-100 bg-white text-blue-600 shadow-sm">
                  <Icon className="h-5 w-5" />
                  <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-[10px] font-bold text-white">{i + 1}</span>
                </span>
                <h3 className="mt-4 text-sm font-bold text-slate-900">{s.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-500">{s.text}</p>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
