import Image from "next/image";
import Logo from "@/components/Logo";

export default function Hero() {
  return (
    <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-ink text-white">
      <Image
        src="/images/hero-leather.jpg"
        alt="Premium full-grain leather craftsmanship"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/25" />
      <div className="absolute inset-0 bg-black/20" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-20 pt-36 sm:px-8 sm:pb-24 lg:px-10 lg:pb-28">
        <div className="flex max-w-2xl flex-col items-start">
          <div className="hero-animate mb-8 flex items-center gap-4 text-white">
            <Logo className="h-12 w-12 sm:h-14 sm:w-14" />
            <span className="font-serif text-3xl tracking-[0.12em] text-white sm:text-4xl md:text-5xl">
              BULL HIDE
            </span>
          </div>

          <h1 className="hero-animate hero-animate-delay-1 font-serif text-4xl leading-[1.1] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
            Crafted with Integrity
          </h1>

          <p className="hero-animate hero-animate-delay-2 mt-6 max-w-md text-base leading-relaxed text-white/75 sm:text-lg">
            Ethical leather goods from a UK-registered house — small-batch,
            laboratory-tested, and built to outlast trends.
          </p>

          <a
            href="#trust"
            className="hero-animate hero-animate-delay-3 group mt-10 inline-flex items-center gap-3 border border-white/35 bg-white/5 px-7 py-3.5 text-[0.7rem] font-medium uppercase tracking-[0.22em] text-white backdrop-blur-sm transition-all duration-300 hover:border-accent hover:bg-accent hover:text-ink"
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
