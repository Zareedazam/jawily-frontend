import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Bull Hide — UK-registered leather goods. Office in East Ham, London. Email info@bullhide.co.uk.",
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-ink pt-32 pb-20 text-white sm:pt-40 sm:pb-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal>
            <p className="text-[0.65rem] font-medium uppercase tracking-[0.22em] text-accent">
              Contact
            </p>
            <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-tight tracking-tight sm:text-5xl md:text-6xl">
              We welcome considered enquiries.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/60">
              Press, partnerships, sourcing questions, or simply a note before
              launch — reach us directly.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-background py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-16 px-5 sm:px-8 lg:grid-cols-2 lg:px-10">
          <Reveal>
            <div>
              <h2 className="font-serif text-3xl text-ink">Direct details</h2>
              <address className="mt-8 space-y-6 text-base not-italic leading-relaxed text-muted">
                <div>
                  <p className="text-[0.65rem] uppercase tracking-[0.18em] text-ink/40">
                    Registered Office
                  </p>
                  <p className="mt-2 text-ink">
                    Office 20247, 182-184 High Street North,
                    <br />
                    East Ham, London E6 2JA
                  </p>
                </div>
                <div>
                  <p className="text-[0.65rem] uppercase tracking-[0.18em] text-ink/40">
                    Email
                  </p>
                  <a
                    href="mailto:info@bullhide.co.uk"
                    className="mt-2 block text-ink transition-colors hover:text-accent-dark"
                  >
                    info@bullhide.co.uk
                  </a>
                </div>
                <div>
                  <p className="text-[0.65rem] uppercase tracking-[0.18em] text-ink/40">
                    Phone
                  </p>
                  <a
                    href="tel:+447500942862"
                    className="mt-2 block text-ink transition-colors hover:text-accent-dark"
                  >
                    +44 (0) 7500 942862
                  </a>
                </div>
                <div>
                  <p className="text-[0.65rem] uppercase tracking-[0.18em] text-ink/40">
                    Company
                  </p>
                  <p className="mt-2 text-ink">Companies House Reg: 17365411</p>
                </div>
              </address>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="border border-black/10 bg-white p-8 sm:p-10">
              <h2 className="font-serif text-3xl text-ink">Send a message</h2>
              <p className="mt-3 text-sm text-muted">
                We aim to respond within two working days.
              </p>
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
