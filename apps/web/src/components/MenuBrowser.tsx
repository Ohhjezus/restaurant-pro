"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useMemo, useState } from "react";
import { dishes, drinks, optionsFor, cleanOpts, cartKey, type Dish, type Drink, type Opts } from "@/data/restaurant";
import { useCart } from "@/components/CartProvider";
import { ForYou } from "@/components/ForYou";
import { recordAdd, recordView, usualSpice, usualSugar } from "@/lib/taste";
import { Reveal } from "@/components/Reveal";

const CATEGORIES = ["All", "Starters", "Mains", "Seafood", "Vegetarian", "Sides", "Desserts"] as const;
const tagStyle: Record<string, string> = {
  vegetarian: "bg-leaf-100 text-leaf-600",
  spicy: "bg-orange-100 text-sun-600",
  signature: "bg-sea-100 text-sea-900",
};


const SPICE_ICON: Record<string, string> = { "Not spicy": "🙂", Mild: "🌶️", Medium: "🌶️🌶️", "Thai hot": "🌶️🌶️🌶️" };

/** Spice level / sugar / ice choices as tappable chips. */
function OptionPicker({ id, opts, setOpts }: { id: string; opts: Opts; setOpts: (o: Opts) => void }) {
  const fields = optionsFor(id);
  if (!fields.length) return null;
  return (
    <div className="mt-5 space-y-4">
      {fields.map((f) => (
        <div key={f.key}>
          <p className="text-sm font-semibold">{f.label}</p>
          <div role="radiogroup" aria-label={f.label} className="mt-2 flex flex-wrap gap-2">
            {f.values.map((v) => {
              const on = opts[f.key] === v;
              return (
                <button key={v} role="radio" aria-checked={on} onClick={() => setOpts({ ...opts, [f.key]: v })} className={`rounded-full px-3.5 py-2 text-sm font-medium transition ${on ? "bg-sea-900 text-white" : "bg-sand-50 text-ink-900 ring-1 ring-sand-200 hover:bg-sand-100"}`}>
                  {f.key === "spice" && <span className="mr-1">{SPICE_ICON[v]}</span>}{v}
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

export function MenuBrowser() {
  const [cat, setCat] = useState<(typeof CATEGORIES)[number]>("All");
  const [vegOnly, setVegOnly] = useState(false);
  const [noNuts, setNoNuts] = useState(false);
  const [noShellfish, setNoShellfish] = useState(false);
  const [open, setOpen] = useState<Dish | null>(null);
  const [drinkOpen, setDrinkOpen] = useState<Drink | null>(null);
  const [opts, setOpts] = useState<Opts>({});
  const [tab, setTab] = useState<"food" | "drinks">("food");
  const [view, setViewState] = useState<"photos" | "list">("list");
  const setView = (v: "photos" | "list") => { setViewState(v); try { localStorage.setItem("sk-menu-view", v); } catch { /* private mode */ } };
  useEffect(() => { try { if (localStorage.getItem("sk-menu-view") === "photos") setViewState("photos"); } catch { /* ignore */ } }, []);
  const [qty, setQty] = useState(1);
  const { cart, inCart, setQty: setCartQty, count, total, openDrawer } = useCart();

  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("dish");
    const d = dishes.find((x) => x.id === id);
    if (d) setOpen(d);
  }, []);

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
      dishes.filter((d) =>
        (cat === "All" || d.category === cat || (cat === "Vegetarian" && d.tags.includes("vegetarian"))) &&
        (!vegOnly || d.tags.includes("vegetarian")) &&
        (!noNuts || !d.allergens.includes("peanuts")) &&
        (!noShellfish || !d.allergens.includes("shellfish")),
      ),
    [cat, vegOnly, noNuts, noShellfish],
  );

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
      {/* Explore: Food / Drinks */}
      <div className="pt-10 text-center">
        <h2 className="font-display text-3xl font-semibold md:text-4xl">Explore our menu</h2>
        <div className="mt-6 flex justify-center gap-3">
          {(["food", "drinks"] as const).map((t) => (
            <button key={t} onClick={() => setTab(t)} aria-pressed={tab === t} className={`min-w-32 rounded-2xl px-8 py-3.5 text-lg font-semibold capitalize transition ${tab === t ? "bg-sun-500 text-white" : "bg-white/10 text-white hover:bg-white/20"}`}>{t}</button>
          ))}
        </div>
      </div>

      {tab === "drinks" && (
        <div data-testid="drinks-list" className="mx-auto max-w-4xl pb-24 pt-4">
          {(["Signature cocktails", "No alcohol", "Beer & wine"] as const).map((sec) => (
            <section key={sec} className="mt-12">
              <h3 className="font-display text-center text-xl font-semibold uppercase tracking-[0.25em] text-sun-300">{sec}</h3>
              <div className="mt-6 grid gap-x-12 sm:grid-cols-2">
                {drinks.filter((d) => d.section === sec).map((d) => (
                  <button key={d.id} onClick={() => setDrinkOpen(d)} className="group block w-full border-b border-white/15 py-4 text-left">
                    <p className="flex items-baseline justify-between gap-4">
                      <span className="font-semibold lowercase transition group-hover:text-sun-300">{d.name}{d.tags?.includes("signature") && <span className="ml-1.5 text-xs text-sun-300">★</span>}</span>
                      <span className="font-semibold tabular-nums">{d.price}</span>
                    </p>
                    <p className="mt-1.5 text-sm lowercase text-white/65">{d.line}</p>
                    {inCart(d.id) ? <span className="mt-2 inline-block rounded-full bg-leaf-600 px-2.5 py-0.5 text-xs font-semibold">✓ {inCart(d.id)} in cart</span> : null}
                  </button>
                ))}
              </div>
            </section>
          ))}
          <p className="mt-10 text-center text-xs text-white/50">Prices in THB · tap a drink to choose sugar & ice and add it to your pre-order · please drink responsibly</p>
        </div>
      )}

      <div className={tab === "drinks" ? "hidden" : ""}>
      <ForYou onPick={(id) => { const d = dishes.find((x) => x.id === id); if (d) setOpen(d); }} />
      {/* Filters — one swipeable line */}
      <div className="sticky top-[60px] z-20 -mx-5 mt-8 border-y border-white/10 bg-sea-950/90 px-5 py-3 backdrop-blur">
        <div className="flex gap-2 overflow-x-auto py-1 text-sm [scrollbar-width:none] [&>*]:shrink-0 [&>*]:whitespace-nowrap [&::-webkit-scrollbar]:hidden">
          {CATEGORIES.map((c) => (
            <button key={c} onClick={() => setCat(c)} className={`rounded-full px-4 py-2 font-medium transition ${cat === c ? "bg-white text-sea-950" : "bg-white/10 text-white hover:bg-white/20"}`}>{c}</button>
          ))}
          <span className="mx-1 w-px self-stretch bg-white/15" />
          {([["🌿 Veg only", vegOnly, setVegOnly], ["🥜 No peanuts", noNuts, setNoNuts], ["🦐 No shellfish", noShellfish, setNoShellfish]] as const).map(([label, on, set]) => (
            <button key={label} onClick={() => set(!on)} className={`rounded-full px-4 py-2 transition ${on ? "bg-sun-500 text-white" : "bg-white/10 text-white/80"}`}>{label}</button>
          ))}
          <button data-open-chat="Can you recommend some dishes for me?" className="rounded-full bg-white/10 px-4 py-2 font-medium text-sun-300 ring-1 ring-sun-300/40 hover:bg-white/20">✨ Ask AI</button>
        </div>
      </div>

      {/* View switch: photo cards or a classic printed-style list */}
      <div className="mt-6 flex items-center justify-between">
        <p className="text-sm text-white/60">{list.length} dishes</p>
        <div role="tablist" aria-label="Menu view" className="flex rounded-full bg-white/10 p-1 text-sm">
          {(["photos", "list"] as const).map((v) => (
            <button key={v} role="tab" aria-selected={view === v} onClick={() => setView(v)} className={`rounded-full px-4 py-1.5 font-medium transition ${view === v ? "bg-white text-sea-950" : "text-white/70 hover:text-white"}`}>
              {v === "photos" ? "▦ Photos" : "☰ List"}
            </button>
          ))}
        </div>
      </div>

      {view === "list" && (
        <div data-testid="menu-list" className="mx-auto mt-4 max-w-4xl pb-24 text-white">
          <p className="text-center text-xs uppercase tracking-[0.3em] text-white/50">Made to share · family style</p>
          {CATEGORIES.filter((c) => c !== "All").map((c) => {
            const rows = list.filter((d) => d.category === c);
            if (!rows.length) return null;
            return (
              <section key={c} className="mt-10 first-of-type:mt-6">
                <h3 className="font-display text-center text-xl font-semibold uppercase tracking-[0.25em] text-sun-300">{c}</h3>
                <div className="mt-6 grid gap-x-12 sm:grid-cols-2">
                  {rows.map((d) => (
                    <button key={d.id} onClick={() => setOpen(d)} className="group border-b border-white/15 py-4 text-left">
                      <span className="flex items-baseline justify-between gap-4">
                        <span className="font-semibold lowercase transition group-hover:text-sun-300">
                          {d.name}
                          {d.tags.includes("spicy") && <span title="Spicy" className="ml-1.5 text-xs">🌶️</span>}
                          {d.tags.includes("vegetarian") && <span title="Vegetarian" className="ml-1 text-xs">🌿</span>}
                          {d.tags.includes("signature") && <span title="Signature" className="ml-1 text-xs text-sun-300">★</span>}
                        </span>
                        <span className="shrink-0 font-semibold tabular-nums">{d.price}</span>
                      </span>
                      <span className="mt-1.5 block text-sm lowercase text-white/65">{d.line}</span>
                      {inCart(d.id) ? <span className="mt-2 inline-block rounded-full bg-leaf-600 px-2.5 py-0.5 text-xs font-semibold">✓ {inCart(d.id)} in cart</span> : null}
                    </button>
                  ))}
                </div>
              </section>
            );
          })}
          <p className="mt-10 text-center text-xs text-white/50">Prices in THB · 🌶️ spicy · 🌿 vegetarian · ★ signature · tap a dish to pre-order</p>
        </div>
      )}

      {/* Grid */}
      <div className={`mt-6 grid gap-6 pb-24 sm:grid-cols-2 lg:grid-cols-3 ${view === "list" ? "hidden" : ""}`}>
        {list.map((d, idx) => (
          <Reveal key={d.id} delay={(idx % 3) * 80} className="h-full">
          <button onClick={() => setOpen(d)} className="group h-full w-full overflow-hidden rounded-3xl bg-white text-left text-ink-900 shadow-sm ring-1 ring-sand-200 transition hover:-translate-y-1 hover:shadow-xl">
            <div className="relative aspect-[4/3] overflow-hidden bg-sand-100">
              <img src={d.photo} alt={d.name} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
              <span className="absolute right-3 top-3 rounded-full bg-white/95 px-3 py-1 text-sm font-semibold text-sun-600 shadow">฿{d.price}</span>
              {inCart(d.id) ? <span className="absolute left-3 top-3 rounded-full bg-leaf-600 px-3 py-1 text-xs font-semibold text-white">✓ {inCart(d.id)} in cart</span> : null}
            </div>
            <div className="p-5">
              <h3 className="text-lg font-semibold">{d.name}</h3>
              <p className="mt-1 line-clamp-2 text-sm text-ink-600">{d.description}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {d.tags.map((t) => <span key={t} className={`rounded-full px-2.5 py-1 text-xs font-medium capitalize ${tagStyle[t]}`}>{t}</span>)}
              </div>
            </div>
          </button>
          </Reveal>
        ))}
        {list.length === 0 && <p className="col-span-full py-16 text-center text-ink-600">No dishes match these filters.</p>}
      </div>
      </div>

      {/* Cart bar */}
      {count > 0 && (
        <button onClick={() => openDrawer("cart")} className="fixed inset-x-3 bottom-24 z-40 mx-auto flex max-w-xl items-center justify-between rounded-2xl bg-sea-950 px-5 py-4 text-white shadow-2xl">
          <span className="font-semibold">🛒 {count} item{count > 1 ? "s" : ""} · ฿{total}</span>
          <span className="rounded-xl bg-sun-500 px-4 py-2 text-sm font-semibold">View cart →</span>
        </button>
      )}

      {/* Dish pop-up — tap outside or ✕ to return to the same place in the menu */}
      {open && (
        <div className="fixed inset-0 z-[60] flex items-end justify-center bg-black/60 backdrop-blur-sm sm:items-center sm:p-6" onClick={() => setOpen(null)} role="dialog" aria-modal="true" aria-label={open.name}>
          <div className="max-h-[92dvh] w-full max-w-lg overflow-y-auto rounded-t-[2rem] bg-white text-ink-900 sm:rounded-[2rem]" onClick={(e) => e.stopPropagation()}>
            <div className="relative">
              <img src={open.photo.replace("w=900", "w=1400")} alt={open.name} className="aspect-[4/3] w-full object-cover" />
              <button onClick={() => setOpen(null)} className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-lg shadow" aria-label="Close">✕</button>
            </div>
            <div className="p-6">
              <div className="flex items-start justify-between gap-4">
                <h2 className="text-3xl font-semibold">{open.name}</h2>
                <span className="font-display text-2xl font-semibold text-sun-600">฿{open.price}</span>
              </div>
              <p className="mt-1 text-sm uppercase tracking-wide text-ink-600">{open.category}</p>
              <p className="mt-4 text-ink-900">{open.description}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {open.tags.map((t) => <span key={t} className={`rounded-full px-2.5 py-1 text-xs font-medium capitalize ${tagStyle[t]}`}>{t}</span>)}
              </div>
              <div className="mt-4 rounded-2xl bg-sand-50 p-4 text-sm">
                <p className="font-semibold">Ingredients</p>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {open.line.split(" · ").map((x) => <li key={x} className="rounded-full bg-white px-2.5 py-1 text-ink-900 ring-1 ring-sand-200">{x}</li>)}
                </ul>
                <p className="mt-3 font-semibold">Allergens</p>
                <p className="mt-1 text-ink-600">
                  {open.allergens.length ? <>Contains <b className="font-semibold text-ink-900">{open.allergens.join(", ")}</b>.</> : "No common allergens listed."}
                </p>
                <div className="mt-3 flex gap-2 rounded-xl bg-sun-300/25 p-3 text-ink-900">
                  <span aria-hidden>💡</span>
                  <p>
                    <b className="font-semibold">Tip:</b> allergic to any of these? Tell us when you book — the kitchen can often leave it out or suggest a safe swap.{" "}
                    <button data-open-chat={`I'm allergic to some ingredients. Can ${open.name} be made without them? Ingredients: ${open.line}`} onClick={() => setOpen(null)} className="font-semibold text-sea-900 underline underline-offset-2">Ask now</button>
                  </p>
                </div>
              </div>

              <OptionPicker id={open.id} opts={opts} setOpts={setOpts} />

              <div className="mt-6 flex items-center gap-3">
                <div className="flex items-center rounded-full ring-1 ring-sand-200">
                  <button onClick={() => setQty(Math.max(1, qty - 1))} className="h-12 w-12 text-xl" aria-label="Less">−</button>
                  <span className="w-8 text-center font-semibold">{qty}</span>
                  <button onClick={() => setQty(Math.min(20, qty + 1))} className="h-12 w-12 text-xl" aria-label="More">+</button>
                </div>
                <button onClick={addToCart} className="flex-1 rounded-full bg-sun-500 py-3.5 font-semibold text-white transition hover:bg-sun-600">
                  🛒 Add to pre-order · ฿{open.price * qty}
                </button>
              </div>
              {inCart(open.id) > 0 && <p className="mt-2 text-center text-xs text-leaf-600">✓ {inCart(open.id)} already in your cart</p>}
              <button data-open-chat={`Tell me more about ${open.name}`} onClick={() => setOpen(null)} className="mt-3 w-full rounded-full py-3 text-sm font-medium text-sea-900 ring-1 ring-sand-200 hover:bg-sand-50">💬 Ask the assistant about this dish</button>
              <p className="mt-3 text-center text-xs text-ink-600">Pre-ordered dishes are prepared for your table booking. Free cancellation until 30 minutes before your booking.</p>
            </div>
          </div>
        </div>
      )}
      {drinkOpen && (
        <div className="fixed inset-0 z-[60] flex items-end justify-center bg-black/60 backdrop-blur-sm sm:items-center sm:p-6" onClick={() => setDrinkOpen(null)} role="dialog" aria-modal="true" aria-label={drinkOpen.name}>
          <div className="max-h-[92dvh] w-full max-w-md overflow-y-auto rounded-t-[2rem] bg-white p-6 text-ink-900 sm:rounded-[2rem]" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-widest text-ink-600">{drinkOpen.section}</p>
                <h2 className="mt-1 text-3xl font-semibold">{drinkOpen.name}</h2>
              </div>
              <button onClick={() => setDrinkOpen(null)} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sand-100 text-lg" aria-label="Close">✕</button>
            </div>
            <p className="mt-3 text-ink-600">{drinkOpen.line}</p>
            <p className="font-display mt-2 text-2xl font-semibold text-sun-600">฿{drinkOpen.price}</p>
            <OptionPicker id={drinkOpen.id} opts={opts} setOpts={setOpts} />
            <div className="mt-6 flex items-center gap-3">
              <div className="flex items-center rounded-full ring-1 ring-sand-200">
                <button onClick={() => setQty(Math.max(1, qty - 1))} className="h-12 w-12 text-xl" aria-label="Less">−</button>
                <span className="w-8 text-center font-semibold">{qty}</span>
                <button onClick={() => setQty(Math.min(20, qty + 1))} className="h-12 w-12 text-xl" aria-label="More">+</button>
              </div>
              <button onClick={addToCart} className="flex-1 rounded-full bg-sun-500 py-3.5 font-semibold text-white transition hover:bg-sun-600">🛒 Add to pre-order · ฿{drinkOpen.price * qty}</button>
            </div>
            {drinkOpen.section !== "No alcohol" && <p className="mt-3 text-center text-xs text-ink-600">Alcohol is served to guests aged 20 and over.</p>}
          </div>
        </div>
      )}
    </>
  );
}
