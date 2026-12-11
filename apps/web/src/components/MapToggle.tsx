"use client";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useT } from "@/i18n";

/** "Show map" button: opens a Google Map inline (in #visit-map) instead of leaving the site. */
export function MapToggle({ query }: { query: string }) {
  const t = useT();
  const [open, setOpen] = useState(false);
  const [slot, setSlot] = useState<HTMLElement | null>(null);
  useEffect(() => setSlot(document.getElementById("visit-map")), []);
  const q = encodeURIComponent(query);
  const map = (
    <div className="glass overflow-hidden rounded-3xl p-2">
      <iframe title={t("Map")} src={`https://www.google.com/maps?q=${q}&z=16&output=embed`} className="h-[55vh] min-h-[320px] w-full rounded-2xl" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      <a href={`https://www.google.com/maps/search/?api=1&query=${q}`} target="_blank" rel="noopener noreferrer" className="block py-3 text-center font-semibold text-white/90 hover:text-sun-300">{t("Open in Google Maps ↗")}</a>
    </div>
  );
  return (
    <>
      <button
        onClick={() => { setOpen((o) => !o); if (!open) setTimeout(() => slot?.scrollIntoView({ behavior: "smooth", block: "center" }), 60); }}
        aria-expanded={open}
        className="rounded-full bg-white/15 px-5 py-3 font-semibold ring-1 ring-white/25 backdrop-blur-md transition hover:bg-white/25"
      >
        {open ? t("Hide map") : t("Show map")}
      </button>
      {open && slot && createPortal(map, slot)}
    </>
  );
}
