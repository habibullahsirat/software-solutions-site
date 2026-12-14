import Container from "../ui/Container";

const defaultLogos = ["Vertex", "Northwind", "Axiom", "Helix", "Quantum", "Nimbus", "Orbital", "Stratus"];

export default function TrustedBy({ logos = defaultLogos }: { logos?: string[] }) {
  return (
    <section className="bg-white pb-16">
      <Container>
        <p className="text-center text-xs font-semibold uppercase tracking-widest text-slate-400">Trusted by innovative companies worldwide</p>
        <div className="mt-8 grid grid-cols-2 items-center gap-6 sm:grid-cols-4 lg:grid-cols-8">
          {logos.map((l) => (
            <div key={l} className="text-center text-lg font-bold tracking-tight text-slate-300 transition-colors duration-300 hover:text-slate-700">{l}</div>
          ))}
        </div>
      </Container>
    </section>
  );
}
