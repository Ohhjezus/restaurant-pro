"use client";
/* eslint-disable @next/next/no-img-element */
import { useRef, useState } from "react";
import { T } from "@/i18n";

// Pink Salmon's four seating areas. Each uses the restaurant's own photo of that space, and
// every attribute listed is visible in that photo (nothing invented).
const SPACES = [
  {
    n: "01", img: "/photos/ps-sand.jpg", title: "On the sand", alt: "Bean bags and parasols on the beach",
    text: "Bean bags and low tables right on the beach, under woven parasols.",
    tags: ["Barefoot", "Sea view", "Parasols"],
    ask: "I'd like to request a table on the sand",
    tint: "#0e3a48", span: "md:col-span-7 md:row-span-2", ratio: "aspect-[4/5] md:aspect-auto md:h-full",
  },
  {
    n: "02", img: "/photos/ps-deck.jpg", title: "Poolside deck", alt: "Sofas and tables beside a pool under shade sails",
    text: "Deep sofas beside a shallow pool, shaded by linen sails.",
    tags: ["Pool", "Sofas", "Shade sails"],
    ask: "I'd like to request a table on the poolside deck",
    tint: "#1d3a33", span: "md:col-span-5", ratio: "aspect-[4/5] md:aspect-[5/4]",
  },
  {
    n: "03", img: "/photos/ps-terrace.jpg", title: "Terrace", alt: "Covered terrace with tables and a sea view",
    text: "A breezy covered terrace looking out to the sea.",
    tags: ["Covered", "Sea breeze", "Dining tables"],
    ask: "I'd like to request a table on the terrace",
    tint: "#4a2a1c", span: "md:col-span-5", ratio: "aspect-[4/5] md:aspect-[5/4]",
  },
  {
    n: "04", img: "/photos/ps-aircon.jpg", title: "Air-con room", alt: "Indoor dining room with a mural and wooden tables",
    text: "A cool indoor room with a hand-drawn mural for hot afternoons.",
    tags: ["Indoor", "Air-conditioned", "Mural"],
    ask: "I'd like to request a table in the air-con room",
    tint: "#3b2430", span: "md:col-span-12", ratio: "aspect-[4/5] md:aspect-[21/9]",
  },
];

/** "Spaces": four seating experiences, each with its own photo, mood tint, tags and a request button. */
/** One space card: photo, mood tint, number, tags and a request button. */
function SpaceCard({ s, active = true, mobile = false }: { s: (typeof SPACES)[number]; active?: boolean; mobile?: boolean }) {
  return (
    <div className={`group relative isolate h-full overflow-hidden rounded-[2rem] text-white shadow-xl shadow-black/10 transition duration-500 ${mobile && !active ? "scale-[0.93] opacity-60" : "scale-100 opacity-100"}`}>
      <div className={`relative ${mobile ? "aspect-[3/4]" : s.ratio}`}>
        <img src={s.img} srcSet={`${s.img.replace(".jpg", "-800.jpg")} 800w, ${s.img} 1400w`} sizes="(min-width: 768px) 60vw, 85vw" alt={s.alt} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover transition duration-[900ms] ease-out group-hover:scale-[1.04]" />
        <div className="absolute inset-0" style={{ background: `linear-gradient(to top, ${s.tint}f2 0%, ${s.tint}b3 38%, ${s.tint}33 62%, transparent 80%)` }} />
        {/* Big outlined number */}
        <span aria-hidden className="font-display absolute right-5 top-3 text-7xl font-semibold leading-none text-transparent [-webkit-text-stroke:1.5px_rgb(255_255_255/0.75)] md:text-8xl">{s.n}</span>
        <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
          <h3 className="font-display text-3xl font-semibold [text-shadow:0_2px_16px_rgb(0_0_0/0.35)] md:text-4xl"><T>{s.title}</T></h3>
          <p className="mt-2 max-w-md text-white/90 [text-shadow:0_1px_12px_rgb(0_0_0/0.35)]"><T>{s.text}</T></p>
          <ul className="mt-4 flex flex-wrap gap-2 text-xs font-medium">
            {s.tags.map((t) => <li key={t} className="rounded-full bg-white/15 px-3 py-1.5 ring-1 ring-white/25 backdrop-blur-sm"><T>{t}</T></li>)}
          </ul>
          <button data-open-chat={s.ask} className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-white/90 px-5 text-sm font-semibold text-sea-950 transition hover:bg-white">
            <T>Request this spot</T> <span aria-hidden>→</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export function SpacesRow() {
  const track = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const onScroll = () => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("li") as HTMLElement | null;
    if (card) setActive(Math.max(0, Math.min(SPACES.length - 1, Math.round(el.scrollLeft / (card.offsetWidth + 16)))));
  };
  const go = (i: number) => {
    const el = track.current;
    const card = el?.querySelector("li") as HTMLElement | null;
    if (el && card) el.scrollTo({ left: i * (card.offsetWidth + 16), behavior: "smooth" });
    setActive(i);
  };
  return (
    <section id="spaces" className="scroll-mt-16 pb-12 pt-6 md:px-5 md:pb-16 md:pt-10">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl px-5 md:px-0">
          <p className="eyebrow">02 / <T>Spaces</T></p>
          <h2 className="mt-2 text-4xl font-semibold md:text-6xl"><T>Pick your spot by the sea</T></h2>
          <p className="mt-4 text-lg text-ink-600"><T>Four ways to spend the day — from bare feet in the sand to a cool room on a hot afternoon.</T></p>
        </div>

        {/* Phones: a swipeable gallery with space tabs and a counter */}
        <div className="md:hidden">
          <div role="tablist" aria-label="Spaces" className="mt-6 flex gap-2 overflow-x-auto px-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {SPACES.map((s, i) => (
              <button key={s.n} role="tab" aria-selected={active === i} onClick={() => go(i)}
                className={`shrink-0 whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-semibold transition ${active === i ? "bg-sea-950 text-white" : "bg-sand-100 text-ink-600 ring-1 ring-sand-200"}`}>
                <T>{s.title}</T>
              </button>
            ))}
          </div>
          <ul ref={track} onScroll={onScroll} className="mt-5 flex pb-6 snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {SPACES.map((s, i) => (
              <li key={s.n} className="w-[84vw] max-w-[360px] shrink-0 snap-start"><SpaceCard s={s} active={active === i} mobile /></li>
            ))}
          </ul>
          <div className="mt-4 flex items-center justify-between px-5">
            <div className="flex gap-1.5" aria-hidden>
              {SPACES.map((s, i) => <span key={s.n} className={`h-1.5 rounded-full transition-all duration-300 ${active === i ? "w-8 bg-accent-text" : "w-1.5 bg-ink-600/30"}`} />)}
            </div>
            <p className="font-display text-lg font-semibold tabular-nums text-ink-900">{SPACES[active].n} <span className="text-ink-600">/ 0{SPACES.length}</span></p>
          </div>
        </div>

        {/* Tablet & desktop: editorial mosaic */}
        <ul className="mt-8 hidden gap-5 md:grid md:grid-cols-12">
          {SPACES.map((s) => (
            <li key={s.n} className={s.span}><SpaceCard s={s} /></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
