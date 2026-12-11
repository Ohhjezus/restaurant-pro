"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useState } from "react";
import { clearTaste, tasteSummary, type TasteSummary } from "@/lib/taste";
import { useMenuText, useT } from "@/i18n";

/** "Welcome back" strip: order again + dishes picked for this guest's taste. Hidden for first-time visitors. */
export function ForYou({ onPick, dark = true }: { onPick: (id: string) => void; dark?: boolean }) {
  const t = useT();
  const mt = useMenuText();
  const [s, setS] = useState<TasteSummary | null>(null);
  useEffect(() => {
    const load = () => setS(tasteSummary());
    load();
    window.addEventListener("sk-taste", load);
    return () => window.removeEventListener("sk-taste", load);
  }, []);
  if (!s?.hasHistory || (!s.orderAgain.length && !s.picks.length)) return null;

  const muted = dark ? "text-white/60" : "text-ink-600";
  return (
    <section data-testid="for-you" className={`mt-8 rounded-3xl p-5 ${dark ? "bg-white/5 ring-1 ring-white/10" : "bg-sand-50 ring-1 ring-sand-200"}`}>
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="font-display text-2xl font-semibold">{t("Welcome back 👋")}</h3>
        <button onClick={clearTaste} className={`text-xs underline underline-offset-2 ${muted}`}>{t("Forget my taste")}</button>
      </div>
      {s.likes.length > 0 && <p className={`mt-1 text-sm ${muted}`}>{t("You seem to love {likes}.", { likes: s.likes.map((x) => t(x)).join(", ") })}{s.spice ? t(" · usually {spice}", { spice: t(s.spice) }) : ""}</p>}

      {s.orderAgain.length > 0 && (
        <>
          <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-sun-300">{t("Order again")}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {s.orderAgain.map((d) => (
              <button key={d.id} onClick={() => onPick(d.id)} className={`rounded-full px-3.5 py-2 text-sm font-medium transition ${dark ? "bg-white/10 hover:bg-white/20" : "bg-card ring-1 ring-sand-200 hover:bg-sand-100"}`}>↻ {mt(d.id, "name", d.name)}</button>
            ))}
          </div>
        </>
      )}

      {s.picks.length > 0 && (
        <>
          <p className="mt-5 text-xs font-semibold uppercase tracking-widest text-sun-300">{t("Picked for you")}</p>
          <div className="-mx-5 mt-2 flex gap-3 overflow-x-auto px-5 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {s.picks.map(({ dish, reason }) => (
              <button key={dish.id} onClick={() => onPick(dish.id)} className="w-44 shrink-0 overflow-hidden rounded-2xl bg-card text-left text-ink-900 shadow-sm">
                <img src={dish.photo.replace("w=900", "w=400")} alt="" loading="lazy" className="aspect-[4/3] w-full bg-sand-100 object-cover" />
                <span className="block p-3">
                  <span className="block text-sm font-semibold leading-tight">{mt(dish.id, "name", dish.name)}</span>
                  <span className="mt-1 block text-xs text-sea-800">{reason.startsWith("Because you like ") ? t("Because you like {x}", { x: t(reason.slice(17)) }) : t(reason)}</span>
                  <span className="mt-1 block text-sm font-semibold text-accent-text">฿{dish.price}</span>
                </span>
              </button>
            ))}
          </div>
        </>
      )}
      <p className={`mt-4 text-xs ${muted}`}>{t("Saved only on this device — no account needed.")}</p>
    </section>
  );
}
