import { ArrowRight, Building, Building2, Briefcase, Factory, GraduationCap, HeartPulse, Landmark, LucideIcon, ShoppingCart, Truck } from "lucide-react";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";

type Industry = { title: string; text: string; icon: LucideIcon };

const defaultIndustries: Industry[] = [
  { title: "Healthcare", text: "HIPAA-aligned platforms for clinical, billing and patient workflows.", icon: HeartPulse },
  { title: "Finance & Banking", text: "Secure, compliant platforms for fintech, lenders and banks.", icon: Landmark },
  { title: "Education", text: "Learning platforms and campus systems built to scale.", icon: GraduationCap },
  { title: "E-commerce", text: "High-converting storefronts and resilient order pipelines.", icon: ShoppingCart },
  { title: "Manufacturing", text: "Connected operations, IoT and supply chain visibility.", icon: Factory },
  { title: "Real Estate", text: "Listing, CRM and property management software.", icon: Building2 },
  { title: "Logistics", text: "Fleet, routing and warehouse management systems.", icon: Truck },
  { title: "Government", text: "Secure, accessible digital services for the public sector.", icon: Building },
  { title: "Professional Services", text: "Workflow automation and client portals for service firms.", icon: Briefcase },
];

export default function Industries({ industries = defaultIndustries }: { industries?: Industry[] }) {
  return (
    <section id="industries" className="bg-white py-20">
      <Container>
        <SectionHeading eyebrow="Industries" title="Built for Regulated, Complex Environments" description="Deep domain experience across industries where reliability and compliance are non-negotiable." />
        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-slate-100 bg-slate-100 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((i, idx) => {
            const Icon = i.icon;
            return (
              <Reveal key={i.title} delay={(idx % 3) * 80} className="bg-white">
                <div className="group h-full p-6 transition-colors duration-300 hover:bg-blue-50/50">
                  <Icon className="h-6 w-6 text-blue-600" />
                  <h3 className="mt-4 font-bold text-slate-900">{i.title}</h3>
                  <p className="mt-2 text-sm text-slate-500">{i.text}</p>
                  <a href="#" className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-blue-600">Explore <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" /></a>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
