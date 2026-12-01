"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { restaurant } from "@/data/restaurant";

const links = [
  { href: "/menu/", label: "Menu" },
  { href: "/about/", label: "About" },
  { href: "/gallery/", label: "Gallery" },
  { href: "/faq/", label: "FAQ" },
  { href: "/contact/", label: "Contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Always visible, see-through "glass" bar; a little darker once the page scrolls.
  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b backdrop-blur-xl transition-colors duration-300 ${
        scrolled ? "border-white/10 bg-sea-950/70 shadow-lg shadow-black/10" : "border-white/0 bg-sea-950/25"
      }`}
    >
      <nav className={`mx-auto flex max-w-6xl items-center justify-between px-5 text-white transition-all duration-300 ${scrolled ? "py-3" : "py-5"}`}>
        <Link href="/" className="font-display text-xl font-semibold">
          Sunset <span className="text-sun-300">Kitchen</span>
        </Link>
        <div className="hidden items-center gap-7 text-sm md:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="opacity-85 transition hover:opacity-100">{l.label}</Link>
          ))}
          <span className="rounded-full border border-white/25 px-2.5 py-1 text-xs opacity-80" title="Thai, Chinese and Russian coming soon">EN</span>
          <a href="/book/" data-open-chat="I would like to book a table" className="rounded-full bg-sun-500 px-5 py-2.5 font-semibold transition hover:bg-sun-600">Book a table</a>
        </div>
        <button className="rounded-lg p-2 md:hidden" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2"><path d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} /></svg>
        </button>
      </nav>
      {open && (
        <div className="mx-4 rounded-2xl bg-white p-4 shadow-xl md:hidden">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="block rounded-lg px-3 py-3 text-ink-900 hover:bg-sand-100" onClick={() => setOpen(false)}>{l.label}</Link>
          ))}
          <div className="mt-2 grid grid-cols-2 gap-2">
            <a href={restaurant.phoneHref} className="rounded-full border border-sea-900 px-4 py-3 text-center font-semibold text-sea-900">📞 Call</a>
            <a href="/book/" data-open-chat="I would like to book a table" className="rounded-full bg-sun-500 px-4 py-3 text-center font-semibold text-white">Book</a>
          </div>
        </div>
      )}
    </header>
  );
}
