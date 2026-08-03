"use client";

import { useState } from "react";
import Reveal from "@/components/Reveal";

const faqs = [
  {
    q: "What leather do you use?",
    a: "We work exclusively with full-grain bull hide — the strongest, most characterful layer of the hide. It is selected for natural grain, durability, and the way it develops a personal patina over time.",
  },
  {
    q: "How do you ensure ethical sourcing?",
    a: "Our supply chain prioritises verified ethical sources. We require transparency on origin and handling, and we only progress materials that meet both our moral and material standards before any cutting begins.",
  },
  {
    q: "What does CLRI lab testing involve?",
    a: "CLRI (Central Leather Research Institute) testing evaluates leather for physical performance and finish integrity. We use laboratory results to validate that our materials meet the benchmarks we set for strength, quality, and longevity.",
  },
  {
    q: "When will products be available?",
    a: "We are finalising samples and quality gates before launch. There is no fixed retail date yet — we will announce first to those on our email list. Integrity before speed.",
  },
  {
    q: "Are you a UK company?",
    a: "Yes. Bull Hide is a UK-registered company (Companies House Reg: 17365411) with a registered office in East Ham, London. We stand behind every piece from the United Kingdom.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <p className="text-[0.65rem] font-medium uppercase tracking-[0.22em] text-accent-dark">
            FAQ
          </p>
          <h2 className="mt-4 font-serif text-4xl leading-tight tracking-tight text-ink sm:text-5xl">
            Straight answers.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted">
            Material, sourcing, testing, and timeline — the questions that
            matter before a brand launches.
          </p>
        </Reveal>

        <div className="mt-12 divide-y divide-black/10 border-y border-black/10">
          {faqs.map((item, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={item.q} delay={i * 40}>
                <div>
                  <button
                    type="button"
                    className="flex w-full items-start justify-between gap-6 py-6 text-left"
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? null : i)}
                  >
                    <span className="font-serif text-xl text-ink sm:text-2xl">
                      {item.q}
                    </span>
                    <span
                      className={`mt-2 shrink-0 text-accent transition-transform duration-300 ${
                        isOpen ? "rotate-45" : ""
                      }`}
                      aria-hidden="true"
                    >
                      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                        <path
                          d="M9 2v14M2 9h14"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                        />
                      </svg>
                    </span>
                  </button>
                  <div
                    className={`grid transition-all duration-400 ease-out ${
                      isOpen ? "grid-rows-[1fr] opacity-100 pb-6" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
