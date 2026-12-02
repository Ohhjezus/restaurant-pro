"use client";

import { useEffect, useState } from "react";
import { restaurant } from "@/data/restaurant";
import { useT } from "@/i18n";

/** "Open today 11:00 – 23:30" using the real hours for today (Bangkok time); "Closed today" on Mondays. */
export function OpenToday() {
  const t = useT();
  const [label, setLabel] = useState<{ open: boolean; hours: string } | null>(null);
  useEffect(() => {
    const dow = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Bangkok" })).getDay();
    const h = restaurant.hours.find((x) => x.dow === dow);
    setLabel(h?.open ? { open: true, hours: `${h.open} – ${h.close}` } : { open: false, hours: "" });
  }, []);
  if (!label) return <><span className="h-2 w-2 rounded-full bg-emerald-400" /> {t("Open today {hours} · Jomtien Beach", { hours: "11:00 – 23:00" })}</>;
  return (
    <>
      <span className={`h-2 w-2 rounded-full ${label.open ? "bg-emerald-400" : "bg-sun-300"}`} />{" "}
      {label.open ? t("Open today {hours} · Jomtien Beach", { hours: label.hours }) : t("Closed today · Jomtien Beach")}
    </>
  );
}
