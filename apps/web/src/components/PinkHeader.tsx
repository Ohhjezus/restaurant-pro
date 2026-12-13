"use client";
/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useEffect, useState } from "react";
import { LangSwitch, useT } from "@/i18n";
import { useCart } from "@/components/CartProvider";
import { PINK_SALMON as brand } from "@/data/brands";

// Pink Salmon header, "bright & airy": sand/white bar with dark text, the hand-written wordmark from the logo,
// inline links on desktop and a light full-screen sheet on phones.

const IconBtn = ({ label, onClick, children, badge, expanded }: { label: string; onClick: () => void; children: React.ReactNode; badge?: number; expanded?: boolean }) => (
  <button onClick={onClick} aria-label={label} aria-expanded={expanded} className="relative flex h-11 w-11 items-center justify-center rounded-full text-sea-950 transition hover:bg-sea-950/[0.06]">
    {children}
    {badge ? <span className="absolute right-0 top-0 flex h-5 min-w-5 items-center justify-center rounded-full bg-sea-950 px-1 text-xs font-semibold text-white">{badge}</span> : null}
  </button>
);

/** `quietTop`: on the home page the hero already shows the full logo, so the wordmark appears once you scroll. */
export function PinkHeader({ quietTop = false }: { quietTop?: boolean }) {
  const t = useT();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { count, openDrawer, setSearchOpen, orders } = useCart();
  const links = brand.nav.filter((l) => l.label !== "Home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > (quietTop ? 260 : 16));
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [quietTop]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", onKey); };
  }, [open]);

  const showMark = !quietTop || scrolled || open;

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-[56] transition-[background-color,box-shadow] duration-300 ${scrolled || open ? "bg-white/90 shadow-[0_1px_0_rgb(20_44_50/0.08)] backdrop-blur-xl" : "bg-transparent"}`}>
        <nav className="mx-auto flex h-16 max-w-[88rem] items-center justify-between gap-2 pl-5 pr-3 md:pr-5">
          <Link href="/pink-salmon/" aria-label={brand.name} tabIndex={showMark ? 0 : -1} className={`flex min-h-11 items-center transition-opacity duration-300 ${showMark ? "opacity-100" : "pointer-events-none opacity-0"}`}>
            <img src="/photos/pink-salmon-wordmark.webp" alt={brand.name} width={628} height={116} className="h-6 w-auto sm:h-7 md:h-8" />
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-flex min-h-11 items-center rounded-full px-4 text-[15px] font-medium text-sea-950 transition hover:bg-sea-950/[0.06]">{t(l.label)}</Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center">
            <Link href={brand.bookHref} tabIndex={showMark ? 0 : -1} className={`mr-1 inline-flex min-h-11 items-center rounded-full bg-sun-500 px-4 text-sm font-semibold text-on-cta transition-[opacity,background-color] duration-300 hover:bg-sun-600 md:mr-2 md:px-5 ${showMark ? "opacity-100" : "pointer-events-none opacity-0"}`}>
              <span className="md:hidden">{t("Reserve")}</span><span className="hidden md:inline">{t("Request a table")}</span>
            </Link>
            <IconBtn label={t("Search the menu")} onClick={() => setSearchOpen(true)}>
              <svg width="21" height="21" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden><circle cx="10" cy="10" r="6.5" /><path d="M15 15l5 5" /></svg>
            </IconBtn>
            <IconBtn label={t("Open cart")} onClick={() => openDrawer("cart")} badge={count}>
              <svg width="21" height="21" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M3 4h2l2.2 10.2a1.5 1.5 0 0 0 1.5 1.2h7.6a1.5 1.5 0 0 0 1.5-1.1L19.5 8H6" /><circle cx="9" cy="19.5" r="1.2" /><circle cx="16" cy="19.5" r="1.2" /></svg>
            </IconBtn>
            <span className="lg:hidden">
              <IconBtn label={open ? t("Close menu") : t("Open menu")} onClick={() => setOpen(!open)} expanded={open}>
                <span aria-hidden className="relative block h-3.5 w-[22px]">
                  <span className={`absolute left-0 h-[1.5px] w-full rounded bg-current transition-all duration-300 ${open ? "top-[6px] rotate-45" : "top-0"}`} />
                  <span className={`absolute left-0 h-[1.5px] w-full rounded bg-current transition-all duration-300 ${open ? "top-[6px] -rotate-45" : "top-[12px]"}`} />
                </span>
              </IconBtn>
            </span>
          </div>
        </nav>
      </header>

      {/* Phone menu: a light sheet that drops down from the bar */}
      <div
        aria-hidden={!open}
        inert={!open}
        className={`fixed inset-0 z-[55] flex flex-col overflow-y-auto bg-white pt-16 transition-[opacity,transform] duration-300 ease-out lg:hidden ${open ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-3 opacity-0"}`}
      >
        <div className="flex flex-1 flex-col px-5 pb-8 pt-4">
          <ul className="divide-y divide-sand-200 border-y border-sand-200">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1} className="font-display flex min-h-16 items-center text-[2rem] font-medium text-sea-950">{t(l.label)}</Link>
              </li>
            ))}
            {orders.length > 0 && (
              <li>
                <button onClick={() => { setOpen(false); openDrawer("orders"); }} tabIndex={open ? 0 : -1} className="font-display flex min-h-16 w-full items-center justify-between text-left text-[2rem] font-medium text-sea-950">
                  {t("My orders")} <span className="font-sans text-base font-semibold text-accent-text">{orders.length}</span>
                </button>
              </li>
            )}
          </ul>
          <Link href={brand.bookHref} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1} className="mt-8 block rounded-full bg-sun-500 px-4 py-4 text-center font-semibold text-on-cta">{t("Request a table")}</Link>
          <div className="mt-auto pt-10">
            <p className="mb-3 text-sm text-ink-600">{t("Language")}</p>
            <LangSwitch tone="light" className="!justify-start" />
          </div>
        </div>
      </div>
    </>
  );
}
