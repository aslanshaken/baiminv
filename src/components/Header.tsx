"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";

const links = [
  { href: "/#buy-box", label: "Buy Box" },
  { href: "/#sellers", label: "Sellers & Brokers" },
  { href: "/#investors", label: "Investors" },
  { href: "/#contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const forceSolid = pathname !== "/";
  const [scrolled, setScrolled] = useState(forceSolid);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (forceSolid) {
      setScrolled(true);
      return;
    }
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [forceSolid]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background,border-color,backdrop-filter] duration-300 ${
          scrolled || open
            ? "border-b border-white/10 bg-[rgba(10,10,11,0.94)] backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="container flex h-[64px] items-center justify-between gap-3 md:h-[72px]">
          <Link
            href="/"
            className="relative z-10 min-w-0 shrink"
            aria-label="Baim Investment Group home"
          >
            <Logo />
          </Link>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-white/75 transition-colors hover:text-[var(--gold-bright)]"
              >
                {link.label}
              </Link>
            ))}
            <Link href="/#contact" className="btn btn-gold !min-h-11 !px-5 !text-sm">
              Get Your LOI
            </Link>
          </nav>

          <button
            type="button"
            className="relative z-10 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] border border-white/15 text-white lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">Menu</span>
            <span className="flex w-5 flex-col gap-1.5">
              <span
                className={`h-px w-full bg-current transition-transform duration-300 ${
                  open ? "translate-y-[7px] rotate-45" : ""
                }`}
              />
              <span
                className={`h-px w-full bg-current transition-opacity duration-200 ${
                  open ? "opacity-0" : ""
                }`}
              />
              <span
                className={`h-px w-full bg-current transition-transform duration-300 ${
                  open ? "-translate-y-[7px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </header>

      <div
        id="mobile-nav"
        className={`nav-panel fixed inset-x-0 top-[64px] z-40 h-[calc(100dvh-64px)] bg-[rgba(10,10,11,0.98)] backdrop-blur-xl transition-transform duration-300 md:top-[72px] md:h-[calc(100dvh-72px)] lg:hidden ${
          open ? "translate-x-0" : "pointer-events-none translate-x-full"
        }`}
      >
        <nav className="container flex flex-col gap-2 py-8" aria-label="Mobile">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="border-b border-white/10 py-4 text-xl text-white"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/#contact"
            onClick={() => setOpen(false)}
            className="btn btn-gold mt-6 w-full"
          >
            Get Your LOI
          </Link>
        </nav>
      </div>
    </>
  );
}
