"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useMemo, useRef, useState } from "react";
import { dishes } from "@/data/restaurant";
import { useCart } from "@/components/CartProvider";

export function SearchOverlay() {
  const { searchOpen, setSearchOpen } = useCart();
  const [q, setQ] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!searchOpen) return;
    setTimeout(() => inputRef.current?.focus(), 50);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSearchOpen(false);
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", onKey); };
  }, [searchOpen, setSearchOpen]);

  const results = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t) return dishes.filter((d) => d.tags.includes("signature"));
    return dishes.filter((d) => [d.name, d.description, d.category, ...d.tags].join(" ").toLowerCase().includes(t));
  }, [q]);

  if (!searchOpen) return null;

  return (
    <div className="fixed inset-0 z-[70] bg-black/50 backdrop-blur-sm" onClick={() => setSearchOpen(false)}>
      <div className="mx-auto mt-4 w-[min(640px,calc(100vw-1.5rem))] overflow-hidden rounded-3xl bg-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-3 border-b border-sand-200 px-5 py-4">
          <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="text-ink-600"><circle cx="9" cy="9" r="6" /><path d="M14 14l4.5 4.5" /></svg>
          <input ref={inputRef} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search dishes — curry, prawn, vegetarian…" className="flex-1 text-lg outline-none" />
          <button onClick={() => setSearchOpen(false)} className="rounded-full px-3 py-1 text-sm text-ink-600 hover:bg-sand-100">Esc</button>
        </div>
        <div className="max-h-[65dvh] overflow-y-auto p-2">
          {!q && <p className="px-3 pb-1 pt-2 text-xs font-semibold uppercase tracking-widest text-ink-600">Popular</p>}
          {results.map((d) => (
            <a key={d.id} href={`/menu/?dish=${d.id}`} onClick={() => setSearchOpen(false)} className="flex items-center gap-4 rounded-2xl p-3 hover:bg-sand-50">
              <img src={d.photo.replace("w=900", "w=200")} alt="" className="h-14 w-14 rounded-xl object-cover" />
              <div className="flex-1">
                <p className="font-semibold">{d.name}</p>
                <p className="line-clamp-1 text-sm text-ink-600">{d.description}</p>
              </div>
              <span className="font-semibold text-sun-600">฿{d.price}</span>
            </a>
          ))}
          {results.length === 0 && (
            <div className="p-6 text-center text-ink-600">
              <p>No dishes found for “{q}”.</p>
              <button data-open-chat={`Do you have something like ${q}?`} onClick={() => setSearchOpen(false)} className="mt-3 rounded-full bg-sea-900 px-5 py-2.5 text-sm font-semibold text-white">✨ Ask the AI assistant</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
