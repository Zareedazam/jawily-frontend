"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Logo from "@/components/Logo";

const links = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Our Products" },
  { href: "/our-story", label: "Our Story" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const solid = scrolled || !isHome || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid
          ? "border-b border-black/8 bg-white/95 shadow-[0_1px_0_rgba(0,0,0,0.04)] backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:h-20 sm:px-8 lg:px-10">
        <Link
          href="/"
          className={`group flex items-center gap-3 transition-opacity hover:opacity-80 ${
            solid ? "text-ink" : "text-white"
          }`}
          aria-label="Bull Hide home"
        >
          <Logo className="h-9 w-9 sm:h-10 sm:w-10" />
          <span className="font-serif text-xl tracking-[0.08em] sm:text-2xl">
            BULL HIDE
          </span>
        </Link>

        <ul className="hidden items-center gap-10 md:flex">
          {links.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`relative text-[0.7rem] font-medium uppercase tracking-[0.22em] transition-colors ${
                    solid
                      ? active
                        ? "text-ink"
                        : "text-ink/55 hover:text-ink"
                      : active
                        ? "text-white"
                        : "text-white/70 hover:text-white"
                  }`}
                >
                  {link.label}
                  {active && (
                    <span className="absolute -bottom-2 left-0 h-px w-full bg-accent" />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        <button
          type="button"
          className={`relative z-50 flex h-10 w-10 flex-col items-center justify-center gap-[5px] md:hidden ${
            solid ? "text-ink" : "text-white"
          }`}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span
            className={`block h-px w-6 origin-center bg-current transition-transform duration-300 ${
              open ? "translate-y-[6px] rotate-45" : ""
            }`}
          />
          <span
            className={`block h-px w-6 bg-current transition-opacity duration-300 ${
              open ? "opacity-0" : "opacity-100"
            }`}
          />
          <span
            className={`block h-px w-6 origin-center bg-current transition-transform duration-300 ${
              open ? "-translate-y-[6px] -rotate-45" : ""
            }`}
          />
        </button>
      </nav>

      <div
        className={`fixed inset-0 top-0 z-40 bg-white transition-transform duration-500 ease-out md:hidden ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex h-full flex-col px-8 pt-28">
          <ul className="flex flex-col gap-8">
            {links.map((link, i) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <li
                  key={link.href}
                  style={{ transitionDelay: open ? `${120 + i * 60}ms` : "0ms" }}
                  className={`transition-all duration-500 ${
                    open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                  }`}
                >
                  <Link
                    href={link.href}
                    className={`font-serif text-4xl tracking-wide ${
                      active ? "text-ink" : "text-ink/40"
                    }`}
                  >
                    {link.label}
                  </Link>
                  {active && <span className="mt-2 block h-px w-12 bg-accent" />}
                </li>
              );
            })}
          </ul>
          <p className="mt-auto mb-12 text-xs uppercase tracking-[0.2em] text-ink/40">
            Crafted with Integrity
          </p>
        </div>
      </div>
    </header>
  );
}
