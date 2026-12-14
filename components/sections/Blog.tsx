import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";

type Post = { title: string; excerpt: string; image: string; date: string; category: string; href: string };

const defaultPosts: Post[] = [
  { title: "How to Choose a Cloud Provider for Regulated Workloads", excerpt: "A practical framework for comparing AWS, Azure and GCP.", image: "/images/blog-1.jpg", date: "Dec 2, 2026", category: "Cloud", href: "#" },
  { title: "5 Signs Your Legacy System Is Holding You Back", excerpt: "When to modernize, and how to do it safely.", image: "/images/blog-2.jpg", date: "Nov 24, 2026", category: "Strategy", href: "#" },
  { title: "Cybersecurity Trends Every Leader Should Watch", excerpt: "What's changing in threat detection and response.", image: "/images/blog-3.jpg", date: "Nov 15, 2026", category: "Security", href: "#" },
  { title: "Digital Transformation Without the Disruption", excerpt: "Lessons from large-scale rollouts.", image: "/images/blog-4.jpg", date: "Nov 6, 2026", category: "Transformation", href: "#" },
];

export default function Blog({ posts = defaultPosts }: { posts?: Post[] }) {
  return (
    <section id="blog" className="bg-slate-50/70 py-20">
      <Container>
        <SectionHeading eyebrow="Insights" title="Ideas Worth Reading Before Your Next Project" description="Practical perspectives on technology, security and delivery from our engineers." />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {posts.map((p, i) => (
            <Reveal key={p.title} delay={i * 100}>
              <article className="group h-full overflow-hidden rounded-2xl border border-slate-100 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src={p.image} alt={p.title} fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
                  <span className="absolute left-3 top-3 rounded-full bg-blue-600 px-2.5 py-1 text-[10px] font-semibold text-white">{p.category}</span>
                </div>
                <div className="p-5">
                  <p className="text-xs text-slate-400">{p.date}</p>
                  <h3 className="mt-2 text-sm font-bold leading-snug text-slate-900 transition-colors group-hover:text-blue-600">{p.title}</h3>
                  <p className="mt-2 text-xs text-slate-500">{p.excerpt}</p>
                  <a href={p.href} className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-blue-600">Read more <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" /></a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <div className="mt-10 text-center"><a href="#" className="text-sm font-semibold text-blue-600">View all articles →</a></div>
      </Container>
    </section>
  );
}
