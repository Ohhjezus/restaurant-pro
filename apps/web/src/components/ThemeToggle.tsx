"use client";

import { useEffect, useState } from "react";
import { useT } from "@/i18n";

/** Light / dark switch. Default follows the phone's setting; the choice is remembered on this device. */
export function ThemeToggle({ variant = "icon" }: { variant?: "icon" | "pill" }) {
  const t = useT();
  const [dark, setDark] = useState(false);
  useEffect(() => { setDark(document.documentElement.classList.contains("dark")); }, []);
  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try { localStorage.setItem("sk-theme", next ? "dark" : "light"); } catch { /* private mode */ }
  };
  const icon = dark ? (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden><circle cx="12" cy="12" r="4.5" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
  ) : (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" /></svg>
  );
  if (variant === "pill")
    return (
      <button type="button" onClick={toggle} className="inline-flex items-center gap-2 min-h-11 rounded-full bg-white/10 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-white/20">
        {icon}{dark ? t("Light mode") : t("Dark mode")}
      </button>
    );
  return (
    <button type="button" onClick={toggle} aria-label={dark ? t("Switch to light mode") : t("Switch to dark mode")} className="flex h-11 w-11 items-center justify-center rounded-full transition hover:bg-white/10">
      {icon}
    </button>
  );
}
