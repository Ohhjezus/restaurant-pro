"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useMemo, useState } from "react";
import { dishes, type Dish } from "@/data/restaurant";

const CATEGORIES = ["All", "Starters", "Mains", "Seafood", "Vegetarian", "Desserts"] as const;
const tagStyle: Record<string, string> = {
  vegetarian: "bg-leaf-100 text-leaf-600",
  spicy: "bg-orange-100 text-sun-600",
  signature: "bg-sea-100 text-sea-900",
};

type Cart = Record<string, number>;

function loadCart(): Cart {
  try { return JSON.parse(localStorage.getItem("sk-cart") || "{}"); } catch { return {}; }
}
function saveCart(c: Cart) {
  try { localStorage.setItem("sk-cart", JSON.stringify(c)); } catch { /* storage unavailable */ }
}

export function MenuBrowser() {
  const [cat, setCat] = useState<(typeof CATEGORIES)[number]>("All");
  const [vegOnly, setVegOnly] = useState(false);
  const [noNuts, setNoNuts] = useState(false);
  const [noShellfish, setNoShellfish] = useState(false);
  const [open, setOpen] = useState<Dish | null>(null);
  const [qty, setQty] = useState(1);
  const [cart, setCart] = useState<Cart>({});

  useEffect(() => {
    setCart(loadCart());
    const id = new URLSearchParams(window.location.search).get("dish");
    const d = dishes.find((x) => x.id === id);
    if (d) setOpen(d);
  }, []);

  // Lock page scroll while the pop-up is open; the page stays exactly where it was.
  useEffect(() => {
    if (!open) return;
    setQty(cart[open.id] || 1);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", onKey); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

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

  const items = Object.entries(cart).filter(([, n]) => n > 0).map(([id, n]) => ({ dish: dishes.find((d) => d.id === id)!, n })).filter((x) => x.dish);
  const count = items.reduce((s, x) => s + x.n, 0);
  const total = items.reduce((s, x) => s + x.n * x.dish.price, 0);
  const preorderMsg = `I'd like to book a table and pre-order: ${items.map((x) => `${x.n}× ${x.dish.name}`).join(", ")}`;

  function update(next: Cart) { setCart(next); saveCart(next); }
  function addToPreorder() {
    if (!open) return;
    update({ ...cart, [open.id]: qty });
    setOpen(null);
  }

  return (
    <>
      {/* Filters */}
      <div className="sticky top-[60px] z-20 -mx-5 border-b border-sand-200 bg-sand-50/95 px-5 py-4 backdrop-blur">
        <div className="flex gap-2 overflow-x-auto pb-1">
          {CATEGORIES.map((c) => (
            <button key={c} onClick={() => setCat(c)} className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition ${cat === c ? "bg-sea-900 text-white" : "bg-white text-ink-900 ring-1 ring-sand-200 hover:bg-sand-100"}`}>{c}</button>
          ))}
        </div>
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1 text-sm [&>*]:shrink-0 [&>*]:whitespace-nowrap">
          {[["🌿 Vegetarian", vegOnly, setVegOnly], ["🥜 No peanuts", noNuts, setNoNuts], ["🦐 No shellfish", noShellfish, setNoShellfish]].map(([label, on, set]) => (
            <button key={label as string} onClick={() => (set as (v: boolean) => void)(!on)} className={`rounded-full px-3 py-1.5 transition ${on ? "bg-sun-500 text-white" : "bg-white text-ink-600 ring-1 ring-sand-200"}`}>{label as string}</button>
          ))}
          <button data-open-chat="Can you recommend some dishes for me?" className="rounded-full bg-white px-3 py-1.5 font-medium text-sea-900 ring-1 ring-sea-900/30 hover:bg-sea-100">✨ Ask AI for recommendations</button>
        </div>
      </div>

      {/* Grid */}
      <div className="mt-8 grid gap-6 pb-32 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((d) => (
          <button key={d.id} onClick={() => setOpen(d)} className="group overflow-hidden rounded-3xl bg-white text-left shadow-sm ring-1 ring-sand-200 transition hover:-translate-y-1 hover:shadow-xl">
            <div className="relative aspect-[4/3] overflow-hidden bg-sand-100">
              <img src={d.photo} alt={d.name} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
              <span className="absolute right-3 top-3 rounded-full bg-white/95 px-3 py-1 text-sm font-semibold text-sun-600 shadow">฿{d.price}</span>
              {cart[d.id] ? <span className="absolute left-3 top-3 rounded-full bg-leaf-600 px-3 py-1 text-xs font-semibold text-white">✓ {cart[d.id]} pre-ordered</span> : null}
            </div>
            <div className="p-5">
              <h3 className="text-lg font-semibold">{d.name}</h3>
              <p className="mt-1 line-clamp-2 text-sm text-ink-600">{d.description}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {d.tags.map((t) => <span key={t} className={`rounded-full px-2.5 py-1 text-xs font-medium capitalize ${tagStyle[t]}`}>{t}</span>)}
              </div>
            </div>
          </button>
        ))}
        {list.length === 0 && <p className="col-span-full py-16 text-center text-ink-600">No dishes match these filters.</p>}
      </div>

      {/* Pre-order bar */}
      {count > 0 && (
        <div className="fixed inset-x-3 bottom-24 z-40 mx-auto flex max-w-xl items-center gap-3 rounded-2xl bg-sea-950 p-3 pl-5 text-white shadow-2xl">
          <div className="flex-1 text-sm">
            <p className="font-semibold">🛒 {count} item{count > 1 ? "s" : ""} · ฿{total}</p>
            <button onClick={() => update({})} className="text-xs text-white/60 underline">Clear</button>
          </div>
          <button data-open-chat={preorderMsg} className="rounded-xl bg-sun-500 px-4 py-3 text-sm font-semibold hover:bg-sun-600">Pre-order with booking →</button>
        </div>
      )}

      {/* Dish pop-up — tap outside or ✕ to return to the same place in the menu */}
      {open && (
        <div className="fixed inset-0 z-[60] flex items-end justify-center bg-black/60 backdrop-blur-sm sm:items-center sm:p-6" onClick={() => setOpen(null)} role="dialog" aria-modal="true" aria-label={open.name}>
          <div className="max-h-[92dvh] w-full max-w-lg overflow-y-auto rounded-t-[2rem] bg-white sm:rounded-[2rem]" onClick={(e) => e.stopPropagation()}>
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
                <p className="font-semibold">Allergens</p>
                <p className="mt-1 text-ink-600">{open.allergens.length ? `Contains ${open.allergens.join(", ")}.` : "No common allergens listed."} Our kitchen can confirm on arrival.</p>
              </div>

              <div className="mt-6 flex items-center gap-3">
                <div className="flex items-center rounded-full ring-1 ring-sand-200">
                  <button onClick={() => setQty(Math.max(1, qty - 1))} className="h-12 w-12 text-xl" aria-label="Less">−</button>
                  <span className="w-8 text-center font-semibold">{qty}</span>
                  <button onClick={() => setQty(Math.min(20, qty + 1))} className="h-12 w-12 text-xl" aria-label="More">+</button>
                </div>
                <button onClick={addToPreorder} className="flex-1 rounded-full bg-sun-500 py-3.5 font-semibold text-white transition hover:bg-sun-600">
                  🛒 Pre-order · ฿{open.price * qty}
                </button>
              </div>
              <button data-open-chat={`Tell me more about ${open.name}`} onClick={() => setOpen(null)} className="mt-3 w-full rounded-full py-3 text-sm font-medium text-sea-900 ring-1 ring-sand-200 hover:bg-sand-50">💬 Ask the assistant about this dish</button>
              <p className="mt-3 text-center text-xs text-ink-600">Pre-orders are added to your table booking and paid at the restaurant.</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
