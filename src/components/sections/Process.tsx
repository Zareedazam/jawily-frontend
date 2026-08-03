import Reveal from "@/components/Reveal";

const steps = [
  {
    num: "01",
    title: "Ethical Sourcing",
    body: "We select full-grain bull hide from verified ethical supply chains — traceable origin, responsible handling, no compromise on material character.",
  },
  {
    num: "02",
    title: "Lab Testing (CLRI)",
    body: "Materials undergo laboratory evaluation at CLRI for strength, finish integrity, and performance — so quality is measured, not assumed.",
  },
  {
    num: "03",
    title: "Sample Approval",
    body: "Prototypes are reviewed against exacting standards for cut, stitch, edge work, and hand-feel. Nothing advances without sign-off.",
  },
  {
    num: "04",
    title: "Handcrafting",
    body: "Small-batch production by skilled artisans. Each piece is shaped, stitched, and finished with the patience luxury requires.",
  },
  {
    num: "05",
    title: "Quality Check",
    body: "Final inspection of every unit — dimensions, hardware, finish, and consistency — before it earns the Bull Hide name.",
  },
];

export default function Process() {
  return (
    <section id="process" className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-[0.65rem] font-medium uppercase tracking-[0.22em] text-accent-dark">
              Our Process
            </p>
            <h2 className="mt-4 font-serif text-4xl leading-tight tracking-tight text-ink sm:text-5xl">
              From hide to hand — five deliberate steps.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted">
              A disciplined path that protects quality at every stage. No
              shortcuts. No silent compromises.
            </p>
          </div>
        </Reveal>

        <ol className="mt-16 grid gap-0 border-t border-black/10 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((step, i) => (
            <Reveal key={step.num} delay={i * 80}>
              <li className="group border-b border-black/10 px-0 py-8 sm:border-r sm:px-5 lg:min-h-[280px] lg:py-10 last:border-r-0">
                <span className="font-serif text-3xl text-accent transition-colors duration-300 group-hover:text-accent-dark">
                  {step.num}
                </span>
                <h3 className="mt-4 font-serif text-xl text-ink">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {step.body}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
