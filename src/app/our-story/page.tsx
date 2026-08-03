import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "The Bull Hide story — a UK-India leather house built on ethical sourcing, CLRI lab testing, and small-batch craftsmanship.",
};

export default function OurStoryPage() {
  return (
    <>
      <section className="relative flex min-h-[70svh] items-end overflow-hidden bg-ink text-white">
        <Image
          src="/images/story-leather.jpg"
          alt="Leather craftsmanship and material detail"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/30" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-16 pt-40 sm:px-8 lg:px-10 lg:pb-20">
          <p className="text-[0.65rem] font-medium uppercase tracking-[0.22em] text-accent">
            Our Story
          </p>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-tight tracking-tight sm:text-5xl md:text-6xl">
            Built on integrity, not urgency.
          </h1>
        </div>
      </section>

      <section className="bg-background py-24 sm:py-32">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <Reveal>
            <div className="space-y-6 text-base leading-relaxed text-muted sm:text-lg">
              <p className="font-serif text-2xl leading-relaxed text-ink sm:text-3xl">
                Bull Hide exists because premium leather should mean more than a
                price tag — it should mean provenance, process, and permanence.
              </p>
              <p>
                We are a UK-registered company with a clear dual commitment: to
                stand behind every piece from London, and to honour the
                craftsmanship traditions and material expertise that connect us
                to India. That bridge is not a marketing line. It is how we
                source, test, and make.
              </p>
              <p>
                Ethical sourcing is non-negotiable. We work with full-grain bull
                hide selected for character and responsibility — materials we
                can explain, not obscure. Before any design advances to
                production, it faces laboratory scrutiny at CLRI. Strength,
                finish, and performance are measured. Approval is earned.
              </p>
              <p>
                We produce in small batches because quality dilutes under
                pressure. Handcrafting, sample discipline, and final quality
                checks are not stages we skip when a calendar gets tight. They
                are the brand.
              </p>
              <p>
                Bull Hide has not launched its first collection yet. That is
                intentional. We would rather arrive complete than arrive early.
                When we do open, every wallet, card holder, and keychain will
                carry the same standard you see described here.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal>
            <p className="text-[0.65rem] font-medium uppercase tracking-[0.22em] text-accent-dark">
              What We Stand For
            </p>
            <h2 className="mt-4 max-w-2xl font-serif text-4xl text-ink sm:text-5xl">
              Four commitments that shape every decision.
            </h2>
          </Reveal>
          <div className="mt-16 grid gap-10 md:grid-cols-2">
            {[
              {
                title: "Ethical Materials",
                body: "Traceable, responsibly handled bull hide — chosen for longevity and honesty of grain.",
              },
              {
                title: "Laboratory Rigor",
                body: "CLRI testing validates what the eye cannot always see. Quality is quantified before it is claimed.",
              },
              {
                title: "UK Accountability",
                body: "Registered in England (17365411), with a London office and a name we put on every piece.",
              },
              {
                title: "Small-Batch Making",
                body: "Limited runs, human hands, and the patience required to finish edges as carefully as faces.",
              },
            ].map((item, i) => (
              <Reveal key={item.title} delay={i * 80}>
                <div className="border-t border-black/10 pt-8">
                  <h3 className="font-serif text-2xl text-ink">{item.title}</h3>
                  <p className="mt-3 text-base leading-relaxed text-muted">
                    {item.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink py-20 text-center text-white sm:py-24">
        <div className="mx-auto max-w-2xl px-5">
          <Reveal>
            <h2 className="font-serif text-3xl sm:text-4xl">
              Want to follow the launch?
            </h2>
            <p className="mt-4 text-white/55">
              Join the list — the only call to action we make.
            </p>
            <Link
              href="/#launch"
              className="mt-8 inline-flex border border-white/30 px-8 py-3.5 text-[0.7rem] font-medium uppercase tracking-[0.2em] text-white transition-colors hover:border-accent hover:bg-accent hover:text-ink"
            >
              Be the First to Know
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
