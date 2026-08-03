import Reveal from "@/components/Reveal";

const pillars = [
  "Ethically Sourced",
  "CLRI Lab Tested",
  "UK Registered Company",
  "Small-Batch Craftsmanship",
];

export default function TrustStrip() {
  return (
    <section
      id="trust"
      className="border-y border-black/10 bg-white"
      aria-label="Brand credentials"
    >
      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:px-10">
        <Reveal>
          <ul className="grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-0 md:divide-x md:divide-black/10">
            {pillars.map((item) => (
              <li
                key={item}
                className="flex items-center justify-center gap-3 px-2 text-center md:px-6"
              >
                <span
                  className="hidden h-1.5 w-1.5 shrink-0 rounded-full bg-accent sm:block"
                  aria-hidden="true"
                />
                <span className="text-[0.65rem] font-medium uppercase tracking-[0.18em] text-ink/80 sm:text-[0.7rem]">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
