import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";

export default function BrandStory() {
  return (
    <section id="story" className="grain bg-background py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-10">
        <Reveal>
          <div className="relative aspect-[4/5] overflow-hidden bg-ink/5">
            <Image
              src="/images/story-leather.jpg"
              alt="Leather hide and craftsmanship detail"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 hover:scale-[1.03]"
            />
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div>
            <p className="text-[0.65rem] font-medium uppercase tracking-[0.22em] text-accent-dark">
              Brand Philosophy
            </p>
            <h2 className="mt-4 font-serif text-4xl leading-tight tracking-tight text-ink sm:text-5xl">
              Why Bull Hide Exists
            </h2>
            <div className="mt-8 space-y-5 text-base leading-relaxed text-muted">
              <p>
                Bull Hide was founded on a simple conviction: leather goods
                should be honest about where they come from, how they are made,
                and how long they are meant to last.
              </p>
              <p>
                We bridge the United Kingdom and India — registering and
                standing behind every piece from London, while working with
                skilled artisans and materials that meet rigorous laboratory
                standards. Our hides are ethically sourced; our prototypes are
                tested at CLRI; our production remains deliberately small-batch.
              </p>
              <p>
                We do not chase volume. We chase integrity — in material, in
                process, and in the relationship we build with those who will
                carry our work for years to come.
              </p>
            </div>
            <Link
              href="/our-story"
              className="group mt-10 inline-flex items-center gap-2 text-[0.7rem] font-medium uppercase tracking-[0.2em] text-ink transition-colors hover:text-accent-dark"
            >
              Read Our Story
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
