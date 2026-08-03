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
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const solid = scrolled || !isHome || open;

  const closeMenu = () => setOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid
          ? "border-b border-black/10 bg-white/95 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:h-20 sm:px-8 lg:px-10">
        <Link
          href="/"
          onClick={closeMenu}
          className={`group flex min-h-11 items-center gap-3 transition-opacity hover:opacity-80 ${
            solid ? "text-black" : "text-white"
          }`}
          aria-label="Bull Hide home"
        >
          <Logo className="h-9 w-9 sm:h-10 sm:w-10" />
          <span className="font-serif text-xl tracking-[0.1em] sm:text-2xl">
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
                  className={`relative inline-flex min-h-11 items-center text-[0.7rem] font-medium uppercase tracking-[0.22em] transition-colors ${
                    solid
                      ? active
                        ? "text-black"
                        : "text-black/55 hover:text-black"
                      : active
                        ? "text-white"
                        : "text-white/70 hover:text-white"
                  }`}
                >
                  {link.label}
                  {active && (
                    <span className="absolute bottom-2 left-0 h-px w-full bg-accent" />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        <button
          type="button"
          className={`relative z-[60] flex h-11 w-11 flex-col items-center justify-center gap-[7px] md:hidden ${
            solid ? "text-black" : "text-white"
          }`}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span
            className={`block h-0.5 w-6 origin-center bg-current transition-transform duration-300 ${
              open ? "translate-y-[9px] rotate-45" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-6 bg-current transition-opacity duration-300 ${
              open ? "opacity-0" : "opacity-100"
            }`}
          />
          <span
            className={`block h-0.5 w-6 origin-center bg-current transition-transform duration-300 ${
              open ? "-translate-y-[9px] -rotate-45" : ""
            }`}
          />
        </button>
      </nav>

      <div
        className={`fixed inset-0 top-0 z-40 bg-white transition-transform duration-500 ease-out md:hidden ${
          open
            ? "translate-x-0 pointer-events-auto"
            : "translate-x-full pointer-events-none"
        }`}
        aria-hidden={!open}
      >
        <div className="flex h-full flex-col px-8 pt-28">
          <ul className="flex flex-col gap-2">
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
                    onClick={closeMenu}
                    className={`flex min-h-14 items-center font-serif text-4xl tracking-wide ${
                      active ? "text-black" : "text-black/35"
                    }`}
                  >
                    {link.label}
                  </Link>
                  {active && <span className="mb-2 block h-px w-12 bg-accent" />}
                </li>
              );
            })}
          </ul>
          <p className="mt-auto mb-12 text-xs uppercase tracking-[0.2em] text-black/40">
            Crafted with Integrity
          </p>
        </div>
      </div>
    </header>
  );
}
