"use client";

import { FormEvent, useState } from "react";
import Reveal from "@/components/Reveal";

export default function EmailSignup() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "done">("idle");

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus("done");
    setEmail("");
  }

  return (
    <section id="launch" className="grain bg-surface-warm py-24 sm:py-32">
      <div className="mx-auto max-w-2xl px-5 text-center sm:px-8">
        <Reveal>
          <p className="text-[0.65rem] font-medium uppercase tracking-[0.22em] text-accent-dark">
            Launch List
          </p>
          <h2 className="mt-4 font-serif text-4xl leading-tight tracking-tight text-ink sm:text-5xl">
            Be the first to know when we launch
          </h2>
          <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-muted">
            Join a quiet list for launch updates, craft notes, and early access
            announcements. No spam. No hard sell.
          </p>
        </Reveal>

        <Reveal delay={100}>
          {status === "done" ? (
            <p className="mt-10 font-serif text-xl text-ink">
              Thank you — you&apos;re on the list.
            </p>
          ) : (
            <form
              onSubmit={onSubmit}
              className="mx-auto mt-10 flex w-full max-w-lg flex-col gap-3 sm:flex-row"
            >
              <label htmlFor="launch-email" className="sr-only">
                Email address
              </label>
              <input
                id="launch-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="h-13 flex-1 border border-ink/15 bg-white px-5 text-sm text-ink placeholder:text-ink/35 transition-colors focus:border-accent"
              />
              <button
                type="submit"
                className="h-13 shrink-0 bg-ink px-8 text-[0.7rem] font-medium uppercase tracking-[0.2em] text-white transition-colors duration-300 hover:bg-accent-dark"
              >
                Notify Me
              </button>
            </form>
          )}
          <p className="mt-4 text-xs text-ink/40">
            By joining, you agree to receive occasional updates from Bull Hide.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
