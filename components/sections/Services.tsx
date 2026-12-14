import { ArrowRight, Brain, Cloud, Code2, GitBranch, Globe, Lightbulb, Server, ShieldCheck, Workflow, LucideIcon } from "lucide-react";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";

type Service = { title: string; text: string; icon: LucideIcon; span: string; dark?: boolean };

const defaultServices: Service[] = [
  { title: "IT Consulting", text: "Strategic guidance to align your technology roadmap with business outcomes — architecture reviews, vendor selection and cost optimization.", icon: Lightbulb, span: "lg:col-span-6", dark: true },
  { title: "Software Development", text: "Custom software built for scale, security and maintainability.", icon: Code2, span: "lg:col-span-3" },
  { title: "Web Development", text: "High-performance websites and web apps with modern frameworks.", icon: Globe, span: "lg:col-span-3" },
  { title: "Cloud Solutions", text: "Migration, architecture and optimization across AWS, Azure and GCP.", icon: Cloud, span: "lg:col-span-4" },
  { title: "Cybersecurity", text: "Threat detection, compliance and hardened infrastructure.", icon: ShieldCheck, span: "lg:col-span-4" },
  { title: "AI & Machine Learning", text: "Practical AI that automates work and surfaces insight.", icon: Brain, span: "lg:col-span-4" },
  { title: "DevOps", text: "CI/CD, observability and infrastructure as code for faster releases.", icon: GitBranch, span: "lg:col-span-3" },
  { title: "Digital Transformation", text: "Modernize legacy systems and processes without disruption.", icon: Workflow, span: "lg:col-span-3" },
  { title: "Managed IT Services", text: "Proactive monitoring, helpdesk and infrastructure management — backed by a 99.9% SLA and 24/7 expert support.", icon: Server, span: "lg:col-span-6", dark: true },
];

export default function Services({ services = defaultServices }: { services?: Service[] }) {
  return (
    <section id="services" className="bg-slate-50/70 py-20">
      <Container>
        <SectionHeading eyebrow="What We Do" title="End-to-End IT & Technology Services" description="From strategy through delivery, we cover the full lifecycle of modern technology." />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-12">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <Reveal key={s.title} delay={(i % 3) * 100} className={`${s.span} sm:col-span-1`}>
                <div className={`group flex h-full flex-col rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${s.dark ? "border-transparent bg-[#0b1020] text-white" : "border-slate-100 bg-white"}`}>
                  <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${s.dark ? "bg-white/10 text-blue-300" : "bg-blue-50 text-blue-600"}`}>
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className={`mt-5 text-lg font-bold ${s.dark ? "text-white" : "text-slate-900"}`}>{s.title}</h3>
                  <p className={`mt-2 flex-1 text-sm leading-relaxed ${s.dark ? "text-slate-300" : "text-slate-500"}`}>{s.text}</p>
                  <a href="#" className={`mt-5 inline-flex items-center gap-1.5 text-sm font-semibold ${s.dark ? "text-blue-300" : "text-blue-600"}`}>
                    Learn more <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
