"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { Wordmark } from "@/components/brand-icons";

const links = [
  { href: "#the-why", label: "The why" },
  { href: "#plan", label: "Event plan" },
  { href: "#hosts", label: "Hosts" },
  { href: "#faq", label: "FAQ" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,padding] duration-500 ${
        scrolled || open ? "bg-cream/95 py-3 shadow-[0_1px_0_var(--color-latte)] backdrop-blur-md" : "py-5"
      }`}
    >
      <div className="mx-auto flex max-w-[1180px] items-center justify-between gap-6 px-5 sm:px-8">
        <a href="#top" aria-label="Meetup with Gurlzzz, home">
          <Wordmark className="text-[1.35rem] sm:text-2xl" />
        </a>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-6 xl:gap-8">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-[0.92rem] font-medium text-ink-soft transition-colors hover:text-berry">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#apply"
            className="group hidden items-center gap-2 rounded-full border border-blush-deep bg-blush px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-blush-deep sm:inline-flex"
          >
            Join us
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="inline-flex size-11 items-center justify-center rounded-full border border-latte bg-foam text-ink lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        className={`grid transition-[grid-template-rows] duration-500 ease-out lg:hidden ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <nav aria-label="Mobile" className="overflow-hidden">
          <ul className="mx-auto flex max-w-[1180px] flex-col px-5 pt-4 pb-7 sm:px-8">
            {links.map((l) => (
              <li key={l.href} className="border-b border-latte">
                <a href={l.href} onClick={() => setOpen(false)} className="block py-4 font-serif text-2xl font-medium text-ink">
                  {l.label}
                </a>
              </li>
            ))}
            <li className="pt-6">
              <a
                href="#apply"
                onClick={() => setOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-blush px-6 py-4 font-semibold text-ink"
              >
                Join us <ArrowRight className="size-4" />
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
