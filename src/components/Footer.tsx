import Link from "next/link";
import Logo from "@/components/Logo";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Our Products" },
  { href: "/our-story", label: "Our Story" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black text-white">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex min-h-11 items-center gap-3 text-white">
              <Logo className="h-9 w-9" />
              <span className="font-serif text-2xl tracking-[0.1em]">BULL HIDE</span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/55">
              UK-registered leather goods, crafted in small batches from ethically
              sourced bull hide — tested, approved, and built to last.
            </p>
          </div>

          <div className="lg:col-span-3">
            <p className="text-[0.65rem] font-medium uppercase tracking-[0.22em] text-accent">
              Explore
            </p>
            <ul className="mt-5 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/65 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <p className="text-[0.65rem] font-medium uppercase tracking-[0.22em] text-accent">
              Contact
            </p>
            <address className="mt-5 space-y-3 text-sm not-italic leading-relaxed text-white/65">
              <p>
                Office 20247, 182-184 High Street North,
                <br />
                East Ham, London E6 2JA
              </p>
              <p>
                <a
                  href="mailto:info@bullhide.co.uk"
                  className="transition-colors hover:text-white"
                >
                  info@bullhide.co.uk
                </a>
              </p>
              <p>
                <a
                  href="tel:+447500942862"
                  className="transition-colors hover:text-white"
                >
                  +44 (0) 7500 942862
                </a>
              </p>
              <p className="text-white/40">Companies House Reg: 17365411</p>
            </address>

            <div className="mt-6 flex items-center gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-11 w-11 items-center justify-center border border-white/20 text-white/60 transition-colors hover:border-accent hover:text-accent"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="3" y="3" width="18" height="18" rx="4" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-11 w-11 items-center justify-center border border-white/20 text-white/60 transition-colors hover:border-accent hover:text-accent"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M6.94 8.5H3.75V20h3.19V8.5zM5.35 7.05a1.85 1.85 0 110-3.7 1.85 1.85 0 010 3.7zM20.25 20h-3.18v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94V20H9.9V8.5h3.05v1.57h.04c.43-.8 1.46-1.65 3.01-1.65 3.22 0 3.81 2.12 3.81 4.88V20z" />
                </svg>
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
                className="flex h-11 w-11 items-center justify-center border border-white/20 text-white/60 transition-colors hover:border-accent hover:text-accent"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.727-8.835L1.254 2.25H8.08l4.253 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-8 text-xs text-white/35 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Bull Hide. All rights reserved.</p>
          <p className="uppercase tracking-[0.15em]">Crafted with Integrity</p>
        </div>
      </div>
    </footer>
  );
}
