import Image from "next/image";
import Reveal from "@/components/Reveal";

const shots = [
  {
    src: "/images/gallery-1.jpg",
    alt: "Macro leather grain texture",
    className: "md:col-span-2 md:row-span-2 aspect-[4/3] md:aspect-auto md:min-h-[520px]",
  },
  {
    src: "/images/gallery-2.jpg",
    alt: "Handcrafted leather edge detail",
    className: "aspect-[4/3]",
  },
  {
    src: "/images/gallery-3.jpg",
    alt: "Workshop stitching and finish detail",
    className: "aspect-[4/3]",
  },
  {
    src: "/images/craft-detail.jpg",
    alt: "Close-up of leather craftsmanship",
    className: "md:col-span-2 aspect-[21/9]",
  },
];

export default function Gallery() {
  return (
    <section id="craftsmanship" className="bg-ink py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <div className="max-w-xl">
            <p className="text-[0.65rem] font-medium uppercase tracking-[0.22em] text-accent">
              Craftsmanship Gallery
            </p>
            <h2 className="mt-4 font-serif text-4xl leading-tight tracking-tight text-white sm:text-5xl">
              The material speaks first.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-white/55">
              Grain, stitch, edge, and hand — the quiet details that separate
              lasting leather from disposable fashion.
            </p>
          </div>
        </Reveal>
      </div>

      <div className="mt-14 grid gap-3 px-0 sm:gap-4 md:grid-cols-4 md:px-5 lg:px-10">
        {shots.map((shot, i) => (
          <Reveal
            key={shot.src}
            delay={i * 60}
            className={shot.className}
          >
            <div className="relative h-full min-h-[240px] w-full overflow-hidden">
              <Image
                src={shot.src}
                alt={shot.alt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
