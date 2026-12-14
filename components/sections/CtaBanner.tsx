import Container from "../ui/Container";
import Button from "../ui/Button";
import Reveal from "../ui/Reveal";

export default function CtaBanner() {
  return (
    <section id="contact" className="relative overflow-hidden bg-[#0b1020] py-20 text-center">
      <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-[600px] -translate-x-1/2 rounded-full bg-blue-600/30 blur-3xl" />
      <Container className="relative">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-blue-300">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-400" /> Let&apos;s Talk
          </span>
          <h2 className="mx-auto mt-5 max-w-2xl text-3xl font-bold text-white sm:text-4xl">Ready to Build What&apos;s Next?</h2>
          <p className="mx-auto mt-4 max-w-xl text-slate-300">Whether you&apos;re modernizing legacy systems or launching something new, our team is ready to help you move faster.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href="#estimate" variant="primary">Get Started</Button>
            <Button href="#" variant="light">Request a Demo</Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
