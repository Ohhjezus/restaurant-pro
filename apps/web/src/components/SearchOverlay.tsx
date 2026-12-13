"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useMemo, useRef, useState } from "react";
import { dishes, type Dish } from "@/data/restaurant";
import { psDishes } from "@/data/pinkMenu";
import { useBrand } from "@/components/BrandProvider";
import { setSearchMenu } from "@/lib/smartSearch";
import { useCart } from "@/components/CartProvider";
import { searchGrouped } from "@/lib/smartSearch";
import { tasteSummary, type TasteSummary } from "@/lib/taste";
import { useMenuText, useT } from "@/i18n";

type AiResult = { q: string; answer: string; ids: string[] };
const byId = new Map([...dishes, ...psDishes].map((d) => [d.id, d]));
const SUGGESTIONS = ["fish", "seafood", "sticky rice", "not spicy", "vegetarian", "rice, fish, beef, pork"];

function DishRow({ d, onPick, badge }: { d: Dish; onPick: () => void; badge?: string }) {
  const mt = useMenuText();
  return (
    <a href={`${d.id.startsWith("ps-") ? "/pink-salmon/menu/" : "/menu/"}?dish=${d.id}`} onClick={onPick} className="flex items-center gap-4 rounded-2xl p-3 hover:bg-sand-50">
      {d.photo ? <img src={d.photo.replace("w=900", "w=200")} alt="" className="h-14 w-14 rounded-xl bg-white object-cover" /> : <span aria-hidden className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-sand-100 text-xl">🍽️</span>}
      <div className="min-w-0 flex-1">
        <p className="font-semibold">
          {mt(d.id, "name", d.name)}
          {badge && <span className="ml-2 rounded-full whitespace-nowrap bg-sun-300/40 px-2 py-0.5 align-middle text-[10px] font-bold uppercase tracking-wide text-[#7a3510] dark:bg-sun-600/25 dark:text-sun-300">{badge}</span>}
        </p>
        <p className="line-clamp-1 text-sm text-ink-600">{mt(d.id, "description", d.description)}</p>
      </div>
      <span className="font-semibold text-accent-text">฿{d.price}</span>
    </a>
  );
}

export function SearchOverlay() {
  const t = useT();
  const { searchOpen, setSearchOpen } = useCart();
  const [q, setQ] = useState("");
  const [ai, setAi] = useState<AiResult | null>(null);
  const [aiLoading, setAiLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const [taste, setTaste] = useState<TasteSummary | null>(null);
  useEffect(() => { if (searchOpen) setTaste(tasteSummary()); }, [searchOpen]);

  useEffect(() => {
    if (!searchOpen) return;
    setTimeout(() => inputRef.current?.focus(), 50);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSearchOpen(false);
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", onKey); };
  }, [searchOpen, setSearchOpen]);

  // Ask the AI after the customer stops typing (understands full sentences in any language).
  useEffect(() => {
    const term = q.trim();
    // The AI search knows the demo menu only, so client previews use the instant search.
    if (term.length < 3 || document.documentElement.dataset.brand === "pink-salmon") { setAi(null); setAiLoading(false); return; }
    setAiLoading(true);
    const ctrl = new AbortController();
    const t = setTimeout(async () => {
      try {
        const r = await fetch(`/api/search?q=${encodeURIComponent(term)}`, { signal: ctrl.signal });
        const data = await r.json();
        setAi({ q: term, answer: data.answer || "", ids: Array.isArray(data.ids) ? data.ids : [] });
      } catch { /* offline or aborted: keyword results still show */ }
      finally { if (!ctrl.signal.aborted) setAiLoading(false); }
    }, 700);
    return () => { clearTimeout(t); ctrl.abort(); };
  }, [q]);

  const pinkMenu = useBrand().id === "pink-salmon";
  const menu = pinkMenu ? psDishes : dishes;
  setSearchMenu(menu);
  const found = useMemo(() => (q.trim() ? searchGrouped(q) : { groups: [], missing: [], flat: menu.filter((d) => d.tags.includes("signature")) }), [q, menu]);
  const grouped = found.groups.length + found.missing.length > 1;

  // Single search: AI picks first, then the rest of the instant matches. Lists: one section per food.
  const aiFresh = ai && ai.q === q.trim() ? ai : null;
  const aiDishes = grouped ? [] : ((aiFresh?.ids || []).map((id) => byId.get(id)).filter(Boolean) as Dish[]);
  const rest = found.flat.filter((d) => !aiDishes.some((a) => a.id === d.id));
  const close = () => setSearchOpen(false);

  if (!searchOpen) return null;
  const term = q.trim();

  return (
    <div className="fixed inset-0 z-[70] bg-black/50 backdrop-blur-sm" onClick={close}>
      <div className="mx-auto mt-4 w-[min(640px,calc(100vw-1.5rem))] overflow-hidden rounded-3xl bg-card shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-3 border-b border-sand-200 px-5 py-4">
          <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="shrink-0 text-ink-600"><circle cx="9" cy="9" r="6" /><path d="M14 14l4.5 4.5" /></svg>
          <input ref={inputRef} value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("Search or ask — “fish”, “something not spicy”…")} className="min-w-0 flex-1 text-lg outline-none" />
          {q ? (
            <button onClick={() => setQ("")} aria-label={t("Clear")} className="rounded-full px-2 py-1 text-ink-600 hover:bg-sand-100">✕</button>
          ) : (
            <button onClick={close} className="rounded-full px-3 py-1 text-sm text-ink-600 hover:bg-sand-100">{t("Esc")}</button>
          )}
        </div>

        <div className="max-h-[70dvh] overflow-y-auto p-2">
          {!term && (
            <>
              <div className="flex flex-wrap gap-2 px-3 pb-2 pt-3">
                {SUGGESTIONS.map((s) => (
                  <button key={s} onClick={() => setQ(s)} className="rounded-full border border-sand-200 px-3 py-1.5 text-sm text-ink-900 hover:border-sea-600 hover:text-sea-800">{t(s)}</button>
                ))}
              </div>
              {taste?.hasHistory && (taste.orderAgain.length > 0 || taste.picks.length > 0) && (
                <div data-testid="search-for-you">
                  {taste.orderAgain.length > 0 && <p className="px-3 pb-1 pt-2 text-xs font-semibold uppercase tracking-widest text-accent-text">{t("↻ Order again")}</p>}
                  {taste.orderAgain.slice(0, 2).map((d) => <DishRow key={`a-${d.id}`} d={d} onPick={close} />)}
                  {taste.picks.length > 0 && <p className="px-3 pb-1 pt-3 text-xs font-semibold uppercase tracking-widest text-accent-text">{t("Picked for you")}</p>}
                  {taste.picks.slice(0, 3).map(({ dish, reason }) => <DishRow key={`p-${dish.id}`} d={dish} onPick={close} badge={reason.startsWith("Because you like ") ? `♥ ${t(reason.slice(17))}` : t(reason)} />)}
                </div>
              )}
              <p className="px-3 pb-1 pt-2 text-xs font-semibold uppercase tracking-widest text-ink-600">{t("Popular")}</p>
            </>
          )}

          {term.length >= 3 && (
            <div data-testid="ai-answer" className="m-2 rounded-2xl bg-sea-100/60 p-4">
              <p className="text-xs font-bold uppercase tracking-widest text-sea-800">{t("✨ AI assistant")}</p>
              {aiLoading && !aiFresh ? (
                <p className="mt-1 animate-pulse text-sm text-ink-600">{t("Thinking about “{q}”…", { q: term })}</p>
              ) : aiFresh?.answer ? (
                <p className="mt-1 text-[15px] leading-relaxed text-ink-900">{aiFresh.answer}</p>
              ) : (
                <p className="mt-1 text-sm text-ink-600">{t("Here’s what matches “{q}”.", { q: term })}</p>
              )}
              <button data-open-chat={`I searched for "${term}". Can you help me choose?`} onClick={close} className="mt-3 rounded-full bg-sea-900 px-4 py-2 text-sm font-semibold text-white">{t("Continue in chat →")}</button>
            </div>
          )}

          {grouped ? (
            <>
              {found.groups.map((g) => (
                <section key={g.term} data-testid="search-group">
                  <p className="px-3 pb-1 pt-4 text-sm font-bold text-ink-900">{g.label} <span className="font-normal text-ink-600">· {g.dishes.length}</span></p>
                  {g.dishes.map((d) => <DishRow key={d.id} d={d} onPick={close} />)}
                </section>
              ))}
              {found.missing.length > 0 && (
                <p data-testid="search-missing" className="mx-3 mt-3 rounded-2xl border border-dashed border-sand-200 p-3 text-sm text-ink-600">
                  {t("Not on our menu: {list}. Ask the assistant for something similar.", { list: found.missing.join(", ") })}
                </p>
              )}
            </>
          ) : (
            <>
              {aiDishes.map((d) => <DishRow key={d.id} d={d} onPick={close} badge={t("AI pick")} />)}
              {rest.map((d) => <DishRow key={d.id} d={d} onPick={close} />)}
            </>
          )}

          {term && !grouped && aiDishes.length === 0 && rest.length === 0 && !aiLoading && (
            <div className="p-6 text-center text-ink-600">
              <p>{t("No dishes found for “{q}”.", { q: term })}</p>
              {term.length < 3 && (
                <button data-open-chat={`Do you have something like ${term}?`} onClick={close} className="mt-3 rounded-full bg-sea-900 px-5 py-2.5 text-sm font-semibold text-white">{t("✨ Ask the AI assistant")}</button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
