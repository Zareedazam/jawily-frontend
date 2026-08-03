import Image from "next/image";
import Logo from "@/components/Logo";

export default function Hero() {
  return (
    <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-black text-white">
      <Image
        src="/images/hero-leather.jpg"
        alt="Premium full-grain leather craftsmanship"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center scale-105 animate-[heroZoom_18s_ease-out_forwards]"
      />
      {/* Atmospheric gradient only — keeps type legible without covering the craft */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/20"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-20 pt-36 sm:px-8 sm:pb-24 lg:px-10 lg:pb-28">
        <div className="flex max-w-2xl flex-col items-start">
          <div className="hero-animate mb-6 flex items-center gap-3 text-white sm:mb-8 sm:gap-5">
            <Logo className="h-12 w-12 shrink-0 sm:h-16 sm:w-16 lg:h-[4.5rem] lg:w-[4.5rem]" />
            <h1 className="font-serif text-[2.65rem] leading-none tracking-[0.1em] text-white sm:text-6xl md:text-7xl lg:text-8xl">
              BULL HIDE
            </h1>
          </div>

          <p className="hero-animate hero-animate-delay-1 font-serif text-xl leading-snug tracking-wide text-white/90 sm:text-3xl md:text-4xl">
            Crafted with Integrity
          </p>

          <p className="hero-animate hero-animate-delay-2 mt-5 max-w-md text-base leading-relaxed text-white/70 sm:mt-6 sm:text-lg">
            Ethical leather goods from a UK-registered house — small-batch,
            laboratory-tested, and built to outlast trends.
          </p>

          <a
            href="#trust"
            className="hero-animate hero-animate-delay-3 group mt-10 inline-flex min-h-11 items-center gap-3 border border-white/40 bg-transparent px-8 py-3.5 text-[0.7rem] font-medium uppercase tracking-[0.22em] text-white transition-all duration-300 hover:border-accent hover:bg-accent hover:text-black"
          >
            Discover Our Craft
            <svg
              width="14"
              height="14"
              viewBox="0 0 16 16"
              fill="none"
              className="transition-transform duration-300 group-hover:translate-y-0.5"
              aria-hidden="true"
            >
              <path
                d="M8 2v10M3.5 8.5 8 13l4.5-4.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
