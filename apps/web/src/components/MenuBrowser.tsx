"use client";
/* eslint-disable @next/next/no-img-element */

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { dishes, drinks, optionsFor, cleanOpts, cartKey, type Dish, type Drink, type Opts } from "@/data/restaurant";
import { useCart } from "@/components/CartProvider";
import { ForYou } from "@/components/ForYou";
import { useMenuText, useT } from "@/i18n";
import { useBrand } from "@/components/BrandProvider";
import { psDishes, psDrinks, PS_CATEGORIES, PS_DRINK_SECTIONS } from "@/data/pinkMenu";
import { cleanPhoto, hasCleanPhoto } from "@/data/pinkPhotos";
import { recordAdd, recordView, usualSpice, usualSugar } from "@/lib/taste";

const SK_CATEGORIES = ["All", "Starters", "Mains", "Seafood", "Vegetarian", "Sides", "Desserts"] as const;
const SK_DRINK_SECTIONS = ["Signature cocktails", "No alcohol", "Beer & wine"] as const;


const SPICE_ICON: Record<string, string> = { "Not spicy": "🙂", Mild: "🌶️", Medium: "🌶️🌶️", "Thai hot": "🌶️🌶️🌶️" };

/** Spice level / sugar / ice choices as tappable chips. */
const TRACK: Record<string, string> = {
  spice: "linear-gradient(to right, #7cc4a4, #f6c453 45%, #ee7d3b 75%, #c8371d)",
  sugar: "linear-gradient(to right, #e9e1d3, #f3b46a 60%, #e8763a)",
};

/** Drag-to-choose bar for ordered levels (spice, sugar). Native range input, so finger-dragging works everywhere. */
function LevelSlider({ label, values, value, onChange, icons }: { label: string; values: readonly string[]; value: string; onChange: (v: string) => void; icons?: Record<string, string> }) {
  const t = useT();
  const i = Math.max(0, values.indexOf(value));
  const show = (v: string) => (label.startsWith("Sugar") ? t("{v} sugar", { v }) : t(v));
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <p className="text-sm font-semibold">{t(label)}</p>
        <p className="text-sm font-semibold text-accent-text">{icons?.[value] ? `${icons[value]} ` : ""}{show(value)}</p>
      </div>
      <input
        type="range" min={0} max={values.length - 1} step={1} value={i}
        onChange={(e) => onChange(values[Number(e.target.value)])}
        aria-label={t(label)} aria-valuetext={show(value)}
        className="sk-range mt-3 w-full"
        style={{ background: TRACK[label.startsWith("Spice") ? "spice" : "sugar"] }}
      />
      <div className="mt-1.5 flex justify-between text-xs text-ink-600">
        {values.map((v, k) => (
          <button key={v} type="button" onClick={() => onChange(v)} className={`w-14 ${k === 0 ? "text-left" : k === values.length - 1 ? "text-right" : "text-center"} ${k === i ? "font-semibold text-ink-900" : ""}`}>{label.startsWith("Sugar") ? v : t(v)}</button>
        ))}
      </div>
    </div>
  );
}

/** Pink Salmon add button: thin "+" ring; once added a filled Deep Ocean ✓ (or the count). 44px tap area. */
function PinkAdd({ n, label, onToggle, onPhoto = false }: { n: number; label: string; onToggle: () => void; onPhoto?: boolean }) {
  const t = useT();
  return (
    <button type="button" aria-pressed={n > 0} aria-label={t("Add {name} to pre-order", { name: label })} onClick={(e) => { e.stopPropagation(); onToggle(); }}
      className="group/add -m-1.5 flex h-11 w-11 shrink-0 items-center justify-center">
      <span aria-hidden className={`flex h-8 w-8 items-center justify-center rounded-full text-[15px] font-semibold transition duration-200 group-active/add:scale-90 ${
        n > 0 ? "bg-sea-950 text-white" : onPhoto ? "bg-white/95 text-sea-950 shadow-sm" : "text-sea-950 ring-1 ring-sea-950/30 group-hover/add:ring-sea-950"
      }`}>
        {n > 1 ? n : n === 1 ? (
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 7.5l2.6 2.5L11 4.5" /></svg>
        ) : (
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M7 2.5v9M2.5 7h9" /></svg>
        )}
      </span>
    </button>
  );
}

/** Round select box. Ticked = in the cart. */
function Tick({ on, label, onToggle, dark = true, light = false }: { on: boolean; label: string; onToggle: () => void; dark?: boolean; light?: boolean }) {
  const t = useT();
  const circle = `flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 text-sm font-bold transition-all duration-200 active:scale-90 ${
    on ? "scale-105 border-leaf-600 bg-leaf-600 text-white" : light && dark ? "border-ink-600/45 text-transparent hover:border-sea-950" : dark ? "border-white/25 text-transparent hover:border-white/70" : "border-white bg-black/25 text-transparent backdrop-blur"
  }`;
  const props = { type: "button" as const, role: "checkbox", "aria-checked": on, "aria-label": t("Select {name}", { name: label }), onClick: (e: React.MouseEvent) => { e.stopPropagation(); onToggle(); } };
  // Pink Salmon: same 28px circle inside a 44px tap area.
  if (light) return <button {...props} className="group/tick -m-2 flex h-11 w-11 shrink-0 items-center justify-center"><span aria-hidden className={circle}>✓</span></button>;
  return <button {...props} className={circle}>✓</button>;
}

/** Spice / sugar as sliders, ice as buttons. */
function OptionPicker({ id, opts, setOpts }: { id: string; opts: Opts; setOpts: (o: Opts) => void }) {
  const t = useT();
  const fields = optionsFor(id);
  if (!fields.length) return null;
  return (
    <div className="mt-5 space-y-5 rounded-2xl bg-sand-50 p-4">
      {fields.map((f) =>
        f.key === "ice" ? (
          <div key={f.key}>
            <p className="text-sm font-semibold">{t(f.label)}</p>
            <div role="radiogroup" aria-label={t(f.label)} className="mt-2 flex flex-wrap gap-2">
              {f.values.map((v) => {
                const on = opts[f.key] === v;
                return (
                  <button key={v} role="radio" aria-checked={on} onClick={() => setOpts({ ...opts, [f.key]: v })} className={`rounded-full px-3.5 py-2 text-sm font-medium transition ${on ? "bg-sea-900 text-white" : "bg-card text-ink-900 ring-1 ring-sand-200 hover:bg-sand-100"}`}>{t(v)}</button>
                );
              })}
            </div>
          </div>
        ) : (
          <LevelSlider key={f.key} label={f.label} values={f.values} value={opts[f.key] || f.def} onChange={(v) => setOpts({ ...opts, [f.key]: v })} icons={f.key === "spice" ? SPICE_ICON : undefined} />
        ),
      )}
    </div>
  );
}

export function MenuBrowser() {
  const pink = useBrand().id === "pink-salmon";
  // The menu shown: the demo's or the client preview's.
  const DISHES = pink ? psDishes : dishes;
  const DRINKS = pink ? psDrinks : drinks;
  const CATEGORIES: readonly string[] = pink ? PS_CATEGORIES : SK_CATEGORIES;
  const DRINK_SECTIONS: readonly string[] = pink ? PS_DRINK_SECTIONS : SK_DRINK_SECTIONS;
  const t = useT();
  const mt = useMenuText();
  // Pink Salmon's menu sits on white ("bright & airy"); Sunset Kitchen's on deep sea blue.
  const L = {
    heading: pink ? "text-accent-text" : "text-sun-300",
    soft: pink ? "text-ink-600" : "text-white/60",
    faint: pink ? "text-ink-600" : "text-white/50",
    hover: pink ? "group-hover:text-accent-text" : "group-hover:text-sun-300",
  };
  const [cat, setCat] = useState<(typeof CATEGORIES)[number]>("All");
  const [vegOnly, setVegOnly] = useState(false);
  const [noNuts, setNoNuts] = useState(false);
  const [noShellfish, setNoShellfish] = useState(false);
  const [open, setOpen] = useState<Dish | null>(null);
  const [drinkOpen, setDrinkOpen] = useState<Drink | null>(null);
  const [opts, setOpts] = useState<Opts>({});
  const [tab, setTab] = useState<"food" | "vegetarian" | "gluten" | "drinks">("food");
  const [view, setViewState] = useState<"photos" | "list">("list");
  const setView = (v: "photos" | "list") => { setViewState(v); try { localStorage.setItem("sk-menu-view", v); } catch { /* private mode */ } };
  useEffect(() => { try { if (localStorage.getItem("sk-menu-view") === "photos") setViewState("photos"); } catch { /* ignore */ } }, []);
  const [qty, setQty] = useState(1);
  // Chips near the left edge shrink into a bubble, as if sucked back into the Ask AI button.
  const chipsRef = useRef<HTMLDivElement>(null);
  const bubbleChips = useCallback(() => {
    const box = chipsRef.current;
    if (!box) return;
    const left = box.getBoundingClientRect().left;
    const swiped = box.scrollLeft > 2; // not swiped → every chip at full size
    box.querySelectorAll<HTMLElement>("[data-chip]").forEach((el) => {
      if (!swiped) { el.style.transform = ""; el.style.opacity = ""; return; }
      const x = el.getBoundingClientRect().left - left;
      const t = Math.max(0, Math.min(1, (x + 12) / 48)); // 0 = under Ask AI, 1 = fully out
      el.style.transform = t < 1 ? `translateX(${(1 - t) * -14}px) scale(${0.35 + 0.65 * t})` : "";
      el.style.opacity = t < 1 ? String(t) : "";
    });
  }, []);
  const { cart, inCart, setQty: setCartQty, count, total, openDrawer } = useCart();

  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("dish");
    const d = DISHES.find((x) => x.id === id);
    if (d) setOpen(d);
  }, [DISHES]);

  // Lock page scroll while the pop-up is open; the page stays exactly where it was.
  useEffect(() => {
    const item = open || drinkOpen;
    if (!item) return;
    setQty(1);
    // Pre-select the spice level / sugar this guest usually picks.
    setOpts(cleanOpts(item.id, { spice: usualSpice(), sugar: usualSugar() }));
    recordView(item.id);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(null); setDrinkOpen(null); } };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", onKey); };
  }, [open, drinkOpen]);

  const list = useMemo(
    () =>
      DISHES.filter((d) =>
        (tab !== "vegetarian" || d.tags.includes("vegetarian")) &&
        (tab !== "gluten" || !d.allergens.includes("gluten")) &&
        (cat === "All" || d.category === cat || (cat === "Vegetarian" && d.tags.includes("vegetarian"))) &&
        (!vegOnly || d.tags.includes("vegetarian")) &&
        (!noNuts || !d.allergens.includes("peanuts")) &&
        (!noShellfish || !d.allergens.includes("shellfish")),
      ),
    [DISHES, tab, cat, vegOnly, noNuts, noShellfish],
  );

  // Tick box: tick adds one with the guest's usual spice/sugar; untick removes every line of that item.
  function toggleTick(id: string) {
    if (inCart(id)) { for (const k of Object.keys(cart)) if (k === id || k.startsWith(`${id}|`)) setCartQty(k, 0); return; }
    const o = cleanOpts(id, { spice: usualSpice(), sugar: usualSugar() });
    setCartQty(cartKey(id, o), 1);
    recordAdd(id, 1, o);
  }

  function addToCart() {
    const item = open || drinkOpen;
    if (!item) return;
    const key = cartKey(item.id, opts);
    setCartQty(key, (cart[key] || 0) + qty);
    recordAdd(item.id, qty, opts);
    setOpen(null);
    setDrinkOpen(null);
  }

  return (
    <>
      {/* Menus as a quiet vertical list of links (Girl & the Goat style) */}
      <nav aria-label={t("Menu")} className={pink ? "mx-auto flex w-fit items-center gap-1 rounded-full bg-sand-50 p-1 ring-1 ring-sand-200 mt-10 max-lg:mt-6 max-lg:w-full max-lg:max-w-md max-lg:bg-sand-100 max-lg:ring-0" : "flex flex-col items-center gap-7 pb-4 pt-6"}>
        {(pink ? ([["food", "food"], ["drinks", "drinks"]] as const) : ([["food", "food"], ["vegetarian", "vegetarian"], ["gluten", "gluten-friendly"], ["drinks", "drinks"]] as const)).map(([key, label]) => (
          <button key={key} onClick={() => { setTab(key); setCat("All"); document.getElementById("menu-start")?.scrollIntoView({ behavior: "smooth" }); }} aria-pressed={tab === key}
            className={pink
              ? `font-display min-h-12 rounded-full px-6 text-2xl font-medium capitalize transition max-lg:min-h-11 max-lg:flex-1 max-lg:font-sans max-lg:text-[15px] max-lg:font-semibold ${tab === key ? "bg-sea-950 text-white max-lg:bg-white max-lg:text-sea-950 max-lg:shadow-[0_1px_4px_rgb(20_44_50/0.15)]" : "text-ink-600 hover:text-sea-950"}`
              : `font-display lowercase transition text-2xl tracking-[0.28em] md:text-3xl ${tab === key ? "text-sun-300 underline decoration-1 underline-offset-[10px]" : "text-sun-300/60 hover:text-sun-300"}`}>
            {t(label)}
          </button>
        ))}
      </nav>

      <div id="menu-start" className={pink ? "scroll-mt-20" : "scroll-mt-20 pt-16 text-center"}>
        <h2 className={pink ? "sr-only" : "font-display text-4xl font-semibold lowercase tracking-[0.18em] text-sun-300 md:text-5xl"}>{t(tab === "food" ? "food menu" : tab === "vegetarian" ? "vegetarian menu" : tab === "gluten" ? "gluten-friendly menu" : "drinks menu")}</h2>
        {tab === "gluten" && <p className="mx-auto mt-4 max-w-md text-sm text-white/60">{t("Dishes without gluten ingredients. Soy sauce and shared fryers can carry traces, so tell us if you are coeliac.")}</p>}
        {tab !== "drinks" && tab !== "gluten" && !pink && <p className="mt-4 text-xs uppercase tracking-[0.3em] text-white/50">{t("Made to share · family style")}</p>}
      </div>

      {tab === "drinks" && (
        <div data-testid="drinks-list" className={`mx-auto max-w-2xl pb-24 ${pink ? "pt-4" : "pt-2"}`}>
          {DRINK_SECTIONS.map((sec) => (
            <section key={sec} className="mt-12">
              <h3 className={pink ? "font-display border-b border-sand-200 pb-3 text-3xl font-semibold text-sea-950" : "font-display text-center text-lg font-semibold uppercase tracking-[0.3em] text-sun-300"}>{t(sec)}</h3>
              <div className="mt-6">
                {DRINKS.filter((d) => d.section === sec).map((d) => (
                  <div key={d.id} className="flex items-start gap-3 py-5">
                  {!pink && <span className="pt-0.5"><Tick on={inCart(d.id) > 0} label={d.name} onToggle={() => toggleTick(d.id)} /></span>}
                  <button onClick={() => setDrinkOpen(d)} className="group block min-w-0 flex-1 text-left">
                    <p className="flex items-baseline justify-between gap-4">
                      <span className={`font-display text-xl font-semibold transition ${L.hover} ${pink ? "" : "lowercase"}`}>{mt(d.id, "name", d.name)}</span>
                      {!pink && <span className="font-display text-xl font-semibold tabular-nums">{d.price}</span>}
                    </p>
                    <p className={`mt-2 text-[15px] ${L.soft} ${pink ? "" : "lowercase"}`}>{pink ? d.line : mt(d.id, "line", d.line).replaceAll(" · ", " . ")}</p>
                    {!pink && inCart(d.id) > 1 ? <span className="mt-2 inline-block rounded-full bg-leaf-600 px-2.5 py-0.5 text-xs font-semibold">{t("{n} in cart", { n: inCart(d.id) })}</span> : null}
                  </button>
                  {pink && (
                    <div className="flex shrink-0 flex-col items-end gap-1">
                      <span className="pt-0.5 text-base font-medium tabular-nums text-accent-text">{d.price}</span>
                      <PinkAdd n={inCart(d.id)} label={d.name} onToggle={() => toggleTick(d.id)} />
                    </div>
                  )}
                  </div>
                ))}
              </div>
            </section>
          ))}
          <p className={`mt-10 text-center text-xs ${L.faint}`}>{pink ? t("Prices in THB, from the restaurant's menu · wines priced per bottle · +10% service charge") : t("Prices in THB · tap a drink to choose sugar & ice and add it to your pre-order · please drink responsibly")}</p>
        </div>
      )}

      <div className={tab === "drinks" ? "hidden" : ""}>
      {!pink && <ForYou onPick={(id) => { const d = dishes.find((x) => x.id === id); if (d) setOpen(d); }} />}
      {/* Filters: small pinned Ask AI; chips bubble out of it and shrink back into it when swiped */}
      <div className={`sticky z-20 -mx-5 mt-8 flex items-center gap-2 border-y py-2.5 pl-5 backdrop-blur ${pink ? "top-14 lg:top-16 border-sand-200 bg-white/95" : "top-[60px] border-white/10 bg-sea-950/90"}`}>
        <button data-open-chat="Can you recommend some dishes for me?" className={`relative z-10 shrink-0 rounded-full bg-sun-500 px-3.5 ${pink ? "min-h-11 max-lg:!shadow-none" : "py-2.5"} text-xs font-semibold text-on-cta shadow-lg shadow-sun-600/30 transition hover:bg-sun-600 active:scale-95`}>{t("✨ Ask AI")}</button>
        <div ref={chipsRef} onScroll={bubbleChips} className={`${pink ? "max-lg:pl-0 max-lg:[mask-image:none]" : ""} flex min-w-0 flex-1 gap-1.5 overflow-x-auto py-1 pr-5 text-[13px] [mask-image:linear-gradient(to_right,transparent,black_18px)] [scrollbar-width:none] [&>*]:shrink-0 [&>*]:whitespace-nowrap [&::-webkit-scrollbar]:hidden`}>
          {CATEGORIES.map((c, i) => (
            <button key={c} data-chip style={{ animationDelay: `${i * 45}ms` }} onClick={() => setCat(c)} className={`bubble-in rounded-full px-3.5 py-2.5 font-medium transition-colors ${pink ? (cat === c ? "bg-sea-950 text-white" : "bg-sand-50 text-sea-950 ring-1 ring-inset ring-sand-200 hover:bg-sand-100 max-lg:bg-white") : cat === c ? "bg-white text-sea-950" : "bg-white/10 text-white hover:bg-white/20"}`}>{t(c)}</button>
          ))}
          {!pink && <span className="mx-0.5 w-px self-stretch bg-white/15" />}
          {!pink && ([["Veg only", vegOnly, setVegOnly], ["No peanuts", noNuts, setNoNuts], ["No shellfish", noShellfish, setNoShellfish]] as const).map(([label, on, set], i) => (
            <button key={label} data-chip style={{ animationDelay: `${(CATEGORIES.length + i) * 45}ms` }} onClick={() => set(!on)} className={`bubble-in rounded-full px-3.5 py-2.5 transition-colors ${on ? "bg-sun-500 text-on-cta" : "bg-white/10 text-white/80"}`}>{t(label)}</button>
          ))}
        </div>
      </div>

      {/* View switch: photo cards or a classic printed-style list */}
      <div className="mt-6 flex items-center justify-between">
        <p className={`text-xs ${L.soft}`}>{t("{n} dishes", { n: list.length })}</p>
        <div role="tablist" aria-label={t("Menu view")} className={`flex rounded-full p-0.5 text-xs ${pink ? "bg-sand-50 ring-1 ring-sand-200" : "bg-white/10"}`}>
          {(["photos", "list"] as const).map((v) => (
            <button key={v} role="tab" aria-selected={view === v} onClick={() => setView(v)} className={`rounded-full px-4 font-medium transition ${pink ? "min-h-11" : "py-2.5"} ${pink ? (view === v ? "bg-sea-950 text-white" : "text-ink-600 hover:text-sea-950") : view === v ? "bg-white text-sea-950" : "text-white/70 hover:text-white"}`}>
              {v === "photos" ? t("Photos") : t("List")}
            </button>
          ))}
        </div>
      </div>

      {view === "list" && (
        <div data-testid="menu-list" className={`mx-auto mt-4 max-w-2xl pb-24 ${pink ? "text-sea-950" : "text-white"}`}>
          {CATEGORIES.filter((c) => c !== "All").map((c) => {
            const rows = list.filter((d) => d.category === c);
            if (!rows.length) return null;
            return (
              <section key={c} id={pink ? `list-${c.toLowerCase().replace(/[^a-z]+/g, "-")}` : undefined} className={`mt-16 first-of-type:mt-10 scroll-mt-32 ${pink ? "max-lg:mt-12 max-lg:first-of-type:mt-6" : ""}`}>
                <h3 className={pink ? "font-display border-b border-sand-200 pb-3 text-3xl font-semibold text-sea-950" : "font-display text-center text-lg font-semibold uppercase tracking-[0.3em] text-sun-300"}>{t(c)}</h3>
                <div className="mt-6">
                  {rows.map((d) => (
                    <div key={d.id} className={`flex items-start gap-3 py-5 ${pink ? "max-lg:py-4" : ""}`}>
                    {!pink && <span className="pt-1"><Tick on={inCart(d.id) > 0} label={d.name} onToggle={() => toggleTick(d.id)} /></span>}
                    <button onClick={() => setOpen(d)} className="group flex min-w-0 flex-1 gap-3 text-left">
                      {pink && (d.photo
                        ? <img src={cleanPhoto(d.photo)} alt="" loading="lazy" className="h-14 w-14 shrink-0 rounded-xl bg-white object-cover ring-1 ring-sand-200 lg:hidden" />
                        : <span aria-hidden className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-sand-50 ring-1 ring-sand-200 lg:hidden"><img src="/photos/pink-salmon-mark.webp" alt="" className="h-7 w-7 opacity-50" /></span>)}
                      <span className="block min-w-0 flex-1">
                      <span className="flex items-baseline justify-between gap-4">
                        <span className={`font-display text-xl font-semibold transition ${L.hover} ${pink ? "" : "lowercase"}`}>
                          {mt(d.id, "name", d.name)}
                          {d.tags.includes("spicy") && <span title="Spicy" className="ml-1.5 text-xs">🌶️</span>}
                          {d.tags.includes("vegetarian") && <span title="Vegetarian" className="ml-1 text-xs">🌿</span>}
                          {d.tags.includes("signature") && <span title="Signature" className={`ml-1 text-xs ${L.heading}`}>★</span>}
                        </span>
                        {!pink && <span className="font-display shrink-0 text-xl font-semibold tabular-nums">{d.price}</span>}
                      </span>
                      <span className={`mt-2 block text-[15px] ${L.soft} ${pink ? "" : "lowercase"}`}>{pink ? [d.line, d.description !== d.line ? d.description : ""].filter(Boolean).join(" · ") : mt(d.id, "line", d.line).replaceAll(" · ", " . ")}</span>
                      {!pink && inCart(d.id) > 1 ? <span className="mt-2 inline-block rounded-full bg-leaf-600 px-2.5 py-0.5 text-xs font-semibold">{t("{n} in cart", { n: inCart(d.id) })}</span> : null}
                      </span>
                    </button>
                    {pink && (
                    <div className="flex shrink-0 flex-col items-end gap-1">
                      <span className="pt-0.5 text-base font-medium tabular-nums text-accent-text">{d.price}</span>
                      <PinkAdd n={inCart(d.id)} label={d.name} onToggle={() => toggleTick(d.id)} />
                    </div>
                  )}
                    </div>
                  ))}
                </div>
              </section>
            );
          })}
          <p className={`mt-10 text-center text-xs ${L.faint}`}>{pink ? t("Prices in THB, from the restaurant's menu · +10% service charge · ★ chef's recommendation · please tell us about food allergies") : t("Prices in THB · 🌶️ spicy · 🌿 vegetarian · ★ signature · tap a dish to pre-order")}</p>
        </div>
      )}

      {/* Pink Salmon photos view: only dishes with a photo, per category; the rest are a tap away in the list */}
      {pink && view === "photos" && (
        <div data-testid="menu-photos" className="pb-24">
          {CATEGORIES.filter((c) => c !== "All").map((c) => {
            const rows = list.filter((d) => d.category === c);
            if (!rows.length) return null;
            const withPhoto = rows.filter((d) => d.photo);
            const rest = rows.length - withPhoto.length;
            return (
              <section key={c} className="mt-12 first-of-type:mt-6">
                <h3 className="font-display border-b border-sand-200 pb-3 text-3xl font-semibold text-sea-950">{t(c)}</h3>
                {withPhoto.length ? (
                  <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-6 sm:gap-x-5 lg:grid-cols-3 lg:gap-6">
                    {withPhoto.map((d) => (
                      <div key={d.id} className="relative">
                        <span className="absolute right-2 top-2 z-10 lg:right-3 lg:top-3"><PinkAdd n={inCart(d.id)} label={d.name} onToggle={() => toggleTick(d.id)} onPhoto /></span>
                        <button onClick={() => setOpen(d)} className="group block w-full text-left">
                          <img src={cleanPhoto(d.photo)} alt={d.name} loading="lazy" className={`aspect-[4/3] w-full rounded-2xl ring-1 ring-sand-200 transition active:scale-[0.98] ${hasCleanPhoto(d.photo) ? "object-cover" : "bg-white object-contain"}`} />
                          <span className="mt-2 block text-[1.1rem] font-display font-semibold leading-tight text-sea-950 lg:text-xl">{mt(d.id, "name", d.name)}</span>
                          <span className="mt-0.5 block text-[15px] font-medium tabular-nums text-accent-text">฿{d.price}</span>
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="mt-2">
                    {rows.map((d) => (
                      <div key={d.id} className="flex items-center gap-3 border-b border-sand-200/70 py-3 last:border-0">
                        <button onClick={() => setOpen(d)} className="min-w-0 flex-1 py-1 text-left">
                          <span className="font-display block text-lg font-semibold leading-snug text-sea-950">{mt(d.id, "name", d.name)}</span>
                          <span className="block text-sm text-ink-600">{d.line}</span>
                        </button>
                        <span className="text-base font-medium tabular-nums text-accent-text">{d.price}</span>
                        <PinkAdd n={inCart(d.id)} label={d.name} onToggle={() => toggleTick(d.id)} />
                      </div>
                    ))}
                  </div>
                )}
                {withPhoto.length > 0 && rest > 0 && (
                  <button onClick={() => { setView("list"); setTimeout(() => document.getElementById(`list-${c.toLowerCase().replace(/[^a-z]+/g, "-")}`)?.scrollIntoView({ behavior: "smooth" }), 60); }}
                    className="mt-4 inline-flex min-h-11 items-center text-[15px] font-semibold text-accent-text underline decoration-accent-text/40 underline-offset-[6px]">
                    {t(rest === 1 ? "+ 1 more dish in List view" : "+ {n} more dishes in List view", { n: rest })}
                  </button>
                )}
              </section>
            );
          })}
          {list.length === 0 && <p className="py-16 text-center text-ink-600">{t("No dishes match these filters.")}</p>}
        </div>
      )}

      {/* Grid */}
      <div className={`mt-6 grid gap-6 pb-24 sm:grid-cols-2 lg:grid-cols-3 ${view === "list" || pink ? "hidden" : ""}`}>
        {list.map((d) => (
          <div key={d.id} className="relative h-full">
          <span className="absolute right-3 top-3 z-10">{pink ? <PinkAdd n={inCart(d.id)} label={d.name} onToggle={() => toggleTick(d.id)} onPhoto /> : <Tick on={inCart(d.id) > 0} label={d.name} onToggle={() => toggleTick(d.id)} dark={false} />}</span>
          <button onClick={() => setOpen(d)} className={`group h-full w-full overflow-hidden rounded-3xl bg-card text-left text-ink-900 ring-1 ring-sand-200 transition ${pink ? "hover:ring-sea-950/30" : "shadow-sm hover:-translate-y-1 hover:shadow-xl"}`}>
            <div className="relative aspect-[4/3] overflow-hidden bg-sand-100">
              {d.photo ? (
                <img src={pink ? cleanPhoto(d.photo) : d.photo} alt={d.name} loading="lazy" className={`h-full w-full transition duration-500 group-hover:scale-105 ${pink && !hasCleanPhoto(d.photo) ? "bg-white object-contain" : "object-cover"}`} />
              ) : (
                <span aria-hidden className="flex h-full w-full items-center justify-center bg-sand-100 text-5xl opacity-60">🍽️</span>
              )}
              <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-sm font-semibold text-price shadow">฿{d.price}</span>
            </div>
            <div className="p-5">
              <h3 className="text-lg font-semibold">{mt(d.id, "name", d.name)}{d.tags.includes("spicy") && <span title="Spicy" className="ml-1.5 text-sm">🌶️</span>}{d.tags.includes("vegetarian") && <span title="Vegetarian" className="ml-1 text-sm">🌿</span>}</h3>
              <p className="mt-1 line-clamp-2 text-sm text-ink-600">{mt(d.id, "description", d.description)}</p>
            </div>
          </button>
          </div>
        ))}
        {list.length === 0 && <p className="col-span-full py-16 text-center text-ink-600">{t("No dishes match these filters.")}</p>}
      </div>
      </div>

      {/* Cart bar */}
      {count > 0 && (
        <button onClick={() => openDrawer("cart")} className={`${pink ? "max-lg:hidden" : ""} fixed inset-x-3 bottom-24 z-40 mx-auto flex max-w-xl items-center justify-between rounded-2xl bg-sea-950 px-5 py-4 text-white shadow-2xl`}>
          <span className="font-semibold">{t(count > 1 ? "{n} items" : "{n} item", { n: count })} · ฿{total}</span>
          <span className="rounded-full bg-sun-500 px-4 py-2 text-sm font-semibold text-on-cta">{t("Order →")}</span>
        </button>
      )}

      {/* Dish pop-up — tap outside or ✕ to return to the same place in the menu */}
      {open && (
        <div className="fixed inset-0 z-[60] flex items-end justify-center bg-black/60 backdrop-blur-sm sm:items-center sm:p-6" onClick={() => setOpen(null)} role="dialog" aria-modal="true" aria-label={open.name}>
          <div className="max-h-[92dvh] w-full max-w-lg overflow-y-auto rounded-t-[2rem] bg-card text-ink-900 sm:rounded-[2rem]" onClick={(e) => e.stopPropagation()}>
            <div className="relative">
              {open.photo ? <img src={pink ? cleanPhoto(open.photo) : open.photo.replace("w=900", "w=1400")} alt={open.name} className={`aspect-[4/3] w-full ${pink && !hasCleanPhoto(open.photo) ? "bg-white object-contain" : "object-cover"}`} /> : <div className="h-16" />}
              <button onClick={() => setOpen(null)} className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-lg shadow" aria-label={t("Close")}>✕</button>
            </div>
            <div className="p-6">
              <div className="flex items-start justify-between gap-4">
                <h2 className="text-3xl font-semibold">{mt(open.id, "name", open.name)}</h2>
                <span className="font-display text-2xl font-semibold text-accent-text">฿{open.price}</span>
              </div>
              <p className="mt-1 text-sm uppercase tracking-wide text-ink-600">{t(open.category)}</p>
              {pink ? (
                <>
                  <p className="mt-4 text-lg text-ink-900" lang="th">{open.line}</p>
                  {open.description !== open.line && <p className="mt-1 text-sm text-ink-600">{open.description}</p>}
                  <p className="mt-4 text-sm text-ink-600">{t("Allergen details are not listed on this menu — please tell us about any food allergy before ordering.")}</p>
                </>
              ) : (
                <>
                  <p className="mt-4 text-ink-900">{mt(open.id, "description", open.description)}</p>
                  <p className="mt-4 text-sm text-ink-600"><span className="font-semibold text-ink-900">{t("Ingredients")}:</span> {mt(open.id, "line", open.line)}</p>
                </>
              )}

              <OptionPicker id={open.id} opts={opts} setOpts={setOpts} />

              <div className="mt-6 flex items-center gap-3">
                <div className="flex items-center rounded-full ring-1 ring-sand-200">
                  <button onClick={() => setQty(Math.max(1, qty - 1))} className="h-12 w-12 text-xl" aria-label={t("Less")}>−</button>
                  <span className="w-8 text-center font-semibold">{qty}</span>
                  <button onClick={() => setQty(Math.min(20, qty + 1))} className="h-12 w-12 text-xl" aria-label={t("More")}>+</button>
                </div>
                <button onClick={addToCart} className="flex-1 rounded-full bg-sun-500 py-3.5 font-semibold text-on-cta transition hover:bg-sun-600">
                  {t("Add to pre-order · ฿{p}", { p: open.price * qty })}
                </button>
              </div>
              {inCart(open.id) > 0 && <p className="mt-2 text-center text-xs text-leaf-600">{t("✓ {n} already in your cart", { n: inCart(open.id) })}</p>}
              <button data-open-chat={`Tell me more about ${open.name}`} onClick={() => setOpen(null)} className="mt-4 w-full text-center text-sm font-medium text-sea-900 dark:text-ink-900 underline-offset-4 hover:underline">{t("Questions about this dish? Ask our assistant")}</button>
              <p className="mt-3 text-center text-xs text-ink-600">{pink ? t("Pre-ordered dishes are added to your table request. You can cancel it in My orders.") : t("Pre-ordered dishes are prepared for your table booking. Free cancellation until 30 minutes before your booking.")}</p>
            </div>
          </div>
        </div>
      )}
      {drinkOpen && (
        <div className="fixed inset-0 z-[60] flex items-end justify-center bg-black/60 backdrop-blur-sm sm:items-center sm:p-6" onClick={() => setDrinkOpen(null)} role="dialog" aria-modal="true" aria-label={drinkOpen.name}>
          <div className="max-h-[92dvh] w-full max-w-md overflow-y-auto rounded-t-[2rem] bg-card p-6 text-ink-900 sm:rounded-[2rem]" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-widest text-ink-600">{t(drinkOpen.section)}</p>
                <h2 className="mt-1 text-3xl font-semibold">{mt(drinkOpen.id, "name", drinkOpen.name)}</h2>
              </div>
              <button onClick={() => setDrinkOpen(null)} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sand-100 text-lg" aria-label={t("Close")}>✕</button>
            </div>
            <p className="mt-3 text-ink-600">{mt(drinkOpen.id, "line", drinkOpen.line)}</p>
            <p className="font-display mt-2 text-2xl font-semibold text-accent-text">฿{drinkOpen.price}</p>
            <OptionPicker id={drinkOpen.id} opts={opts} setOpts={setOpts} />
            <div className="mt-6 flex items-center gap-3">
              <div className="flex items-center rounded-full ring-1 ring-sand-200">
                <button onClick={() => setQty(Math.max(1, qty - 1))} className="h-12 w-12 text-xl" aria-label={t("Less")}>−</button>
                <span className="w-8 text-center font-semibold">{qty}</span>
                <button onClick={() => setQty(Math.min(20, qty + 1))} className="h-12 w-12 text-xl" aria-label={t("More")}>+</button>
              </div>
              <button onClick={addToCart} className="flex-1 rounded-full bg-sun-500 py-3.5 font-semibold text-on-cta transition hover:bg-sun-600">{t("Add to pre-order · ฿{p}", { p: drinkOpen.price * qty })}</button>
            </div>
            {drinkOpen.section !== "No alcohol" && <p className="mt-3 text-center text-xs text-ink-600">{t("Alcohol is served to guests aged 20 and over.")}</p>}
          </div>
        </div>
      )}
    </>
  );
}
