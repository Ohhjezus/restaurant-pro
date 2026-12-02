"use client";
/* eslint-disable @next/next/no-img-element */

import { useCallback, useEffect, useState } from "react";
import { useT } from "@/i18n";

export type Shot = { src: string; alt: string; kind: "Food" | "Place" };

/** Masonry photo grid with a full-screen viewer (tap, arrows, swipe, Esc). */
export function GalleryGrid({ shots }: { shots: Shot[] }) {
  const t = useT();
  const [filter, setFilter] = useState<"All" | "Food" | "Place">("All");
  const list = shots.filter((s) => filter === "All" || s.kind === filter);
  const [i, setI] = useState<number | null>(null);
  const go = useCallback((d: number) => setI((x) => (x === null ? x : (x + d + list.length) % list.length)), [list.length]);

  useEffect(() => {
    if (i === null) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setI(null); if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", onKey); };
  }, [i, go]);

  const [touchX, setTouchX] = useState<number | null>(null);

  return (
    <>
      <div className="flex justify-center gap-2">
        {(["All", "Food", "Place"] as const).map((f) => (
          <button key={f} onClick={() => setFilter(f)} aria-pressed={filter === f} className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${filter === f ? "bg-white text-sea-950" : "bg-white/10 text-white hover:bg-white/20"}`}>
            {t(f === "Place" ? "The place" : f)}
          </button>
        ))}
      </div>

      <div className="mt-8 columns-2 gap-3 md:columns-3 [&>*]:mb-3">
        {list.map((s, k) => (
          <button key={s.src} onClick={() => setI(k)} className="group block w-full overflow-hidden rounded-2xl bg-white/5 break-inside-avoid">
            <img src={s.src.replace(/w=\d+/, "w=700")} alt={s.alt} loading="lazy" className={`w-full object-cover transition duration-500 group-hover:scale-105 ${k % 3 === 0 ? "aspect-[3/4]" : k % 3 === 1 ? "aspect-square" : "aspect-[4/3]"}`} />
          </button>
        ))}
      </div>

      {i !== null && list[i] && (
        <div role="dialog" aria-modal="true" aria-label={list[i].alt} className="fixed inset-0 z-[80] flex flex-col bg-black/95" onClick={() => setI(null)}
          onTouchStart={(e) => setTouchX(e.touches[0].clientX)}
          onTouchEnd={(e) => { if (touchX === null) return; const dx = e.changedTouches[0].clientX - touchX; if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1); setTouchX(null); }}>
          <div className="flex items-center justify-between p-4 text-white">
            <span className="text-sm text-white/60">{i + 1} / {list.length}</span>
            <button onClick={() => setI(null)} aria-label={t("Close")} className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-lg">✕</button>
          </div>
          <div className="relative flex flex-1 items-center justify-center px-2 pb-6" onClick={(e) => e.stopPropagation()}>
            <img src={list[i].src.replace(/w=\d+/, "w=1600")} alt={list[i].alt} className="max-h-full max-w-full rounded-xl object-contain" />
            <button onClick={() => go(-1)} aria-label={t("Previous photo")} className="absolute left-3 hidden h-12 w-12 items-center justify-center rounded-full bg-white/15 text-2xl text-white hover:bg-white/25 sm:flex">‹</button>
            <button onClick={() => go(1)} aria-label={t("Next photo")} className="absolute right-3 hidden h-12 w-12 items-center justify-center rounded-full bg-white/15 text-2xl text-white hover:bg-white/25 sm:flex">›</button>
          </div>
          <p className="px-5 pb-8 text-center text-sm text-white/70">{list[i].alt}</p>
        </div>
      )}
    </>
  );
}
