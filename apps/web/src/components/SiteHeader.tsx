"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { LangSwitch, useT } from "@/i18n";
import { useCart } from "@/components/CartProvider";
import { useBrand } from "@/components/BrandProvider";
import { PinkHeader } from "@/components/PinkHeader";




const IconBtn = ({ label, onClick, children, badge }: { label: string; onClick: () => void; children: React.ReactNode; badge?: number }) => (
  <button onClick={onClick} aria-label={label} className="relative flex h-11 w-11 items-center justify-center rounded-full transition hover:bg-white/15">
    {children}
    {badge ? <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-sun-500 px-1 text-xs font-bold text-on-cta">{badge}</span> : null}
  </button>
);

/** Picks the header for the current restaurant: Pink Salmon has its own light header. */
export function SiteHeader({ announce = false }: { announce?: boolean }) {
  const brand = useBrand();
  return brand.id === "pink-salmon" ? <PinkHeader quietTop={announce} /> : <SunsetHeader announce={announce} />;
}

function SunsetHeader({ announce = false }: { announce?: boolean }) {
  const t = useT();
  const brand = useBrand();
  const links = brand.nav;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  // Thin announcement bar (home only), dismissible and remembered on this device.
  const [barOpen, setBarOpen] = useState(false);
  useEffect(() => { if (!announce) return; try { setBarOpen(localStorage.getItem("sk-bar-closed") !== "1"); } catch { setBarOpen(true); } }, [announce]);
  const closeBar = () => { setBarOpen(false); try { localStorage.setItem("sk-bar-closed", "1"); } catch { /* ignore */ } };
  // Page title (e.g. "Menu") slides into the bar once the big heading scrolls under it.
  const [barTitle, setBarTitle] = useState("");
  const [showTitle, setShowTitle] = useState(false);
  useEffect(() => {
    const el = document.querySelector<HTMLElement>("[data-bar-title]");
    if (!el) return;
    setBarTitle(el.dataset.barTitle || el.textContent || "");
    const io = new IntersectionObserver(
      ([e]) => setShowTitle(!e.isIntersecting && e.boundingClientRect.top < 80),
      { rootMargin: "-64px 0px 0px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const { count, openDrawer, setSearchOpen, orders } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const restore = () => { document.body.style.overflow = prev; };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => { restore(); window.removeEventListener("keydown", onKey); };
  }, [open]);

  // Always visible, see-through "glass" bar; a little darker once the page scrolls.
  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-[56] border-b backdrop-blur-xl transition-colors duration-300 ${
        scrolled || open ? "border-white/10 bg-sea-950/75 shadow-lg shadow-black/10" : "border-white/0 bg-sea-950/25"
      }`}
    >
      {announce && (
        <div className={`grid overflow-hidden bg-sea-900 text-white transition-[grid-template-rows,opacity] duration-300 ${barOpen && !scrolled && !open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
          <div className="min-h-0">
            <p className="relative mx-auto max-w-6xl px-10 py-2 text-center text-[13px] leading-snug md:text-sm">
              {t("Planning a birthday or sunset party? Celebrate by the sea with us.")}{" "}
              <button data-open-chat="I'd like to plan a private event or party" className="font-semibold underline underline-offset-2 hover:text-sun-300">{t("Enquire here")}</button>
              <button onClick={closeBar} aria-label={t("Close")} className="absolute right-1 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full text-white/70 hover:bg-white/10 hover:text-white">✕</button>
            </p>
          </div>
        </div>
      )}
      <nav className={`relative mx-auto flex max-w-6xl items-center justify-between px-4 text-white transition-all duration-300 ${scrolled ? "py-2" : "py-4"}`}>
        {barTitle && (
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-hidden={!showTitle}
            tabIndex={showTitle ? 0 : -1}
            className={`font-display absolute left-4 top-1/2 text-xl font-semibold transition-all duration-300 md:left-1/2 md:-translate-x-1/2 ${
              showTitle && !open ? "-translate-y-1/2 opacity-100" : "pointer-events-none -translate-y-[10%] opacity-0"
            }`}
          >
            {t(barTitle)}
          </button>
        )}
        <Link href={brand.base + "/"} aria-label={brand.name} className={`font-display text-xl font-semibold transition-all duration-300 ${showTitle && !open ? "max-md:pointer-events-none max-md:-translate-y-2 max-md:opacity-0" : ""} ${announce && !scrolled && !open ? "pointer-events-none opacity-0" : ""}`}>
          {brand.logo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={brand.logo.light} alt={brand.logo.alt} className="h-11 w-auto md:h-12" />
          ) : (
            <>Sunset <span className="text-sun-300">Kitchen</span></>
          )}
        </Link>
        <div className="flex items-center gap-1">
          {brand.id !== "sunset" && (
            <a href={brand.bookHref} className={`mr-1 inline-flex min-h-10 items-center rounded-full bg-sun-500 px-3.5 text-xs font-semibold uppercase tracking-[0.1em] text-on-cta transition-all duration-300 hover:bg-sun-600 md:hidden ${announce && !scrolled && !open ? "pointer-events-none opacity-0" : ""}`}>{t("Reserve")}</a>
          )}
          <a href={brand.bookHref} data-open-chat="I would like to book a table" className="mr-2 hidden rounded-full bg-sun-500 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-on-cta transition hover:bg-sun-600 md:inline-block">{t("Book a table")}</a>
          <span className="hidden md:block"><ThemeToggle /></span>
          <IconBtn label={t("Search the menu")} onClick={() => setSearchOpen(true)}>
            <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="10" cy="10" r="6.5" /><path d="M15 15l5 5" /></svg>
          </IconBtn>
          <IconBtn label={open ? t("Close menu") : t("Open menu")} onClick={() => setOpen(!open)}>
            <span aria-hidden className="relative block h-4 w-[22px]">
              <span className={`absolute left-0 h-0.5 w-full rounded bg-current transition-all duration-300 ${open ? "top-[7px] rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 top-[7px] h-0.5 w-full rounded bg-current transition-all duration-200 ${open ? "scale-x-0 opacity-0" : ""}`} />
              <span className={`absolute left-0 h-0.5 w-full rounded bg-current transition-all duration-300 ${open ? "top-[7px] -rotate-45" : "top-[14px]"}`} />
            </span>
          </IconBtn>
          <IconBtn label={t("Open cart")} onClick={() => openDrawer("cart")} badge={count}>
            <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 4h2l2.2 10.2a1.5 1.5 0 0 0 1.5 1.2h7.6a1.5 1.5 0 0 0 1.5-1.1L19.5 8H6" /><circle cx="9" cy="19.5" r="1.2" /><circle cx="16" cy="19.5" r="1.2" /></svg>
          </IconBtn>
        </div>
      </nav>

    </header>
      {/* Full-screen menu — always rendered so it can animate in and out */}
      <div
        onClick={(e) => { if ((e.target as HTMLElement).closest("[data-open-chat]")) setOpen(false); }}
        aria-hidden={!open}
        className={`fixed inset-0 z-[55] flex flex-col overflow-y-auto bg-sea-950/95 text-white backdrop-blur-2xl transition-[opacity,clip-path] duration-500 ease-out ${
          open ? "pointer-events-auto opacity-100 [clip-path:circle(150%_at_100%_0)]" : "pointer-events-none opacity-0 [clip-path:circle(0%_at_100%_0)]"
        }`}
      >
        <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-6 pb-10 pt-24">
          <ul className="space-y-1 text-center">
            {links.map((l, i) => (
              <li key={l.href + l.label} style={{ transitionDelay: open ? `${120 + i * 55}ms` : "0ms" }} className={`transition-all duration-500 ${open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}>
                <Link href={l.href} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1} className="font-display inline-block px-4 py-1.5 text-4xl font-semibold transition hover:text-sun-300 md:text-5xl">
                  {t(l.label)}
                </Link>
              </li>
            ))}
            {orders.length > 0 && (
              <li style={{ transitionDelay: open ? `${120 + links.length * 55}ms` : "0ms" }} className={`transition-all duration-500 ${open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}>
                <button onClick={() => { setOpen(false); openDrawer("orders"); }} tabIndex={open ? 0 : -1} className="font-display px-4 py-1.5 text-4xl font-semibold transition hover:text-sun-300 md:text-5xl">
                  {t("My orders")} <span className="align-middle text-base font-sans font-bold text-sun-300">{orders.length}</span>
                </button>
              </li>
            )}
          </ul>

          <div style={{ transitionDelay: open ? "500ms" : "0ms" }} className={`mt-10 w-full max-w-sm transition-all duration-500 ${open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}>
            <a href={brand.bookHref} data-open-chat="I would like to book a table" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1} className="block rounded-full bg-sun-500 px-4 py-3.5 text-center font-semibold text-on-cta hover:bg-sun-600">{t("Book a table")}</a>
            {brand.phone && <a href={brand.phone.href} tabIndex={open ? 0 : -1} className="mt-1 block py-3 text-center text-sm font-semibold text-white/80 hover:text-white">{t("Call")} {brand.phone.label}</a>}
            <div className="mt-8 border-t border-white/10 pt-6">
              <LangSwitch />
              <div className="mt-4 flex justify-center"><ThemeToggle variant="pill" /></div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
