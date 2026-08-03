import Reveal from "@/components/Reveal";

export default function FoundersNote() {
  return (
    <section className="bg-ink text-white py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <p className="text-[0.65rem] font-medium uppercase tracking-[0.22em] text-accent">
            Founder&apos;s Note
          </p>
          <h2 className="mt-4 font-serif text-4xl leading-tight tracking-tight sm:text-5xl">
            A letter, not a pitch.
          </h2>
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-10 space-y-6 font-serif text-lg leading-relaxed text-white/80 sm:text-xl">
            <p>Dear friend,</p>
            <p>
              I started Bull Hide because I was tired of leather goods that
              looked premium in a photograph and failed in the hand. I wanted
              something quieter — pieces that earn their place through material
              honesty and careful making, not through marketing noise.
            </p>
            <p>
              Every hide we select, every test we commission at CLRI, every
              sample we reject until it is right — these are the quiet decisions
              that define us. We are a UK-registered company with deep roots in
              craft, and we will only launch when the work meets the standard I
              would carry myself.
            </p>
            <p>
              Thank you for being here before the launch. Your patience is part
              of the craft.
            </p>
          </div>
          <div className="mt-12 border-t border-white/15 pt-8">
            <p className="font-serif text-2xl text-white">The Founder</p>
            <p className="mt-1 text-sm tracking-[0.15em] uppercase text-white/40">
              Bull Hide · London
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
