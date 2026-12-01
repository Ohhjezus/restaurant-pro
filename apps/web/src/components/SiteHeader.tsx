"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { restaurant } from "@/data/restaurant";
import { useCart } from "@/components/CartProvider";

const links = [
  { href: "/", label: "Home" },
  { href: "/menu/", label: "Menu" },
  { href: "/about/", label: "About" },
  { href: "/gallery/", label: "Gallery" },
  { href: "/faq/", label: "FAQ" },
  { href: "/contact/", label: "Contact" },
];

const languages = [
  { code: "EN", label: "English", ready: true },
  { code: "TH", label: "ไทย", ready: false },
  { code: "ZH", label: "中文", ready: false },
  { code: "RU", label: "Русский", ready: false },
];

const IconBtn = ({ label, onClick, children, badge }: { label: string; onClick: () => void; children: React.ReactNode; badge?: number }) => (
  <button onClick={onClick} aria-label={label} className="relative flex h-11 w-11 items-center justify-center rounded-full transition hover:bg-white/15">
    {children}
    {badge ? <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-sun-500 px-1 text-[11px] font-bold">{badge}</span> : null}
  </button>
);

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { count, openDrawer, setSearchOpen, orders } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Always visible, see-through "glass" bar; a little darker once the page scrolls.
  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b backdrop-blur-xl transition-colors duration-300 ${
        scrolled || open ? "border-white/10 bg-sea-950/75 shadow-lg shadow-black/10" : "border-white/0 bg-sea-950/25"
      }`}
    >
      <nav className={`mx-auto flex max-w-6xl items-center justify-between px-4 text-white transition-all duration-300 ${scrolled ? "py-2" : "py-4"}`}>
        <Link href="/" className="font-display text-xl font-semibold">
          Sunset <span className="text-sun-300">Kitchen</span>
        </Link>
        <div className="flex items-center gap-1">
          <IconBtn label="Search the menu" onClick={() => setSearchOpen(true)}>
            <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="10" cy="10" r="6.5" /><path d="M15 15l5 5" /></svg>
          </IconBtn>
          <IconBtn label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
            <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d={open ? "M5 5l12 12M17 5L5 17" : "M3 6h16M3 11h16M3 16h16"} /></svg>
          </IconBtn>
          <IconBtn label="Open cart" onClick={() => openDrawer("cart")} badge={count}>
            <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 4h2l2.2 10.2a1.5 1.5 0 0 0 1.5 1.2h7.6a1.5 1.5 0 0 0 1.5-1.1L19.5 8H6" /><circle cx="9" cy="19.5" r="1.2" /><circle cx="16" cy="19.5" r="1.2" /></svg>
          </IconBtn>
        </div>
      </nav>

      {open && (
        <>
          <div className="fixed inset-0 top-[60px] -z-10 bg-black/30" onClick={() => setOpen(false)} />
          <div className="mx-auto max-w-6xl px-4 pb-5">
            <div className="ml-auto max-w-sm rounded-3xl bg-white p-3 text-ink-900 shadow-2xl">
              {links.map((l) => (
                <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="block rounded-2xl px-4 py-3 text-lg font-medium hover:bg-sand-100">
                  {l.label}
                </Link>
              ))}
              {orders.length > 0 && (
                <button onClick={() => { setOpen(false); openDrawer("orders"); }} className="block w-full rounded-2xl px-4 py-3 text-left text-lg font-medium hover:bg-sand-100">
                  My orders <span className="ml-1 rounded-full bg-sand-200 px-2 text-sm">{orders.length}</span>
                </button>
              )}
              <div className="mt-2 border-t border-sand-200 px-4 pb-1 pt-3">
                <p className="text-xs font-semibold uppercase tracking-widest text-ink-600">Language</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {languages.map((l) => (
                    <span key={l.code} title={l.ready ? undefined : "Coming soon"} className={`rounded-full px-3 py-1.5 text-sm ${l.ready ? "bg-sea-900 text-white" : "bg-sand-100 text-ink-600"}`}>
                      {l.label}{l.ready ? "" : " · soon"}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2 px-1">
                <a href={restaurant.phoneHref} className="rounded-full px-4 py-3 text-center font-semibold text-sea-900 ring-1 ring-sea-900">📞 Call</a>
                <a href="/book/" data-open-chat="I would like to book a table" onClick={() => setOpen(false)} className="rounded-full bg-sun-500 px-4 py-3 text-center font-semibold text-white">Book a table</a>
              </div>
            </div>
          </div>
        </>
      )}
    </header>
  );
}
