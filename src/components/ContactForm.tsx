"use client";

import { FormEvent, useState } from "react";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }

  if (sent) {
    return (
      <p className="mt-10 font-serif text-xl text-ink">
        Thank you — your message has been noted. We&apos;ll be in touch.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="mt-8 space-y-5">
      <div>
        <label
          htmlFor="name"
          className="text-[0.65rem] uppercase tracking-[0.18em] text-ink/40"
        >
          Name
        </label>
        <input
          id="name"
          name="name"
          required
          className="mt-2 h-12 w-full border border-ink/15 bg-background px-4 text-sm text-ink transition-colors focus:border-accent"
        />
      </div>
      <div>
        <label
          htmlFor="email"
          className="text-[0.65rem] uppercase tracking-[0.18em] text-ink/40"
        >
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className="mt-2 h-12 w-full border border-ink/15 bg-background px-4 text-sm text-ink transition-colors focus:border-accent"
        />
      </div>
      <div>
        <label
          htmlFor="message"
          className="text-[0.65rem] uppercase tracking-[0.18em] text-ink/40"
        >
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="mt-2 w-full border border-ink/15 bg-background px-4 py-3 text-sm text-ink transition-colors focus:border-accent"
        />
      </div>
      <button
        type="submit"
        className="h-12 bg-ink px-8 text-[0.7rem] font-medium uppercase tracking-[0.2em] text-white transition-colors duration-300 hover:bg-accent-dark"
      >
        Send Message
      </button>
    </form>
  );
}
