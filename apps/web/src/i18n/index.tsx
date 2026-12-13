"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { ui } from "./ui";
import { menuText } from "./menu";

export const LANGS = [
  { code: "en", label: "English", short: "EN" },
  { code: "th", label: "ไทย", short: "TH" },
  { code: "zh", label: "中文", short: "中" },
  { code: "ru", label: "Русский", short: "RU" },
] as const;
export type Lang = (typeof LANGS)[number]["code"];

type Ctx = { lang: Lang; setLang: (l: Lang) => void };
const LangCtx = createContext<Ctx>({ lang: "en", setLang: () => {} });

function detect(): Lang {
  try {
    const saved = localStorage.getItem("sk-lang") as Lang | null;
    if (saved && LANGS.some((l) => l.code === saved)) return saved;
  } catch { /* storage off */ }
  const nav = (navigator.language || "en").slice(0, 2).toLowerCase();
  return (LANGS.find((l) => l.code === nav)?.code ?? "en") as Lang;
}

/** Website language. English is pre-rendered; other languages switch in right after load. Saved per device. */
export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  useEffect(() => { setLangState(detect()); }, []);
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try { localStorage.setItem("sk-lang", l); } catch { /* private mode */ }
  }, []);
  return <LangCtx.Provider value={{ lang, setLang }}>{children}</LangCtx.Provider>;
}

export const useLang = () => useContext(LangCtx);

/** t("English text", { n: 12 }) → translated text (falls back to English). */
export function translate(lang: Lang, text: string, vars?: Record<string, string | number>) {
  let out = (lang !== "en" && ui[lang]?.[text]) || text;
  if (vars) for (const [k, v] of Object.entries(vars)) out = out.replaceAll(`{${k}}`, String(v));
  return out;
}
export function useT() {
  const { lang } = useLang();
  return useCallback((text: string, vars?: Record<string, string | number>) => translate(lang, text, vars), [lang]);
}

/** For server components: <T>English text</T> */
export function T({ children, vars }: { children: string; vars?: Record<string, string | number> }) {
  const t = useT();
  return <>{t(children, vars)}</>;
}

/** Dish / drink names, descriptions and ingredient lines in the current language. */
export function useMenuText() {
  const { lang } = useLang();
  return useCallback(
    (id: string, field: "name" | "description" | "line", fallback: string) =>
      (lang !== "en" && menuText[lang]?.[id]?.[field]) || fallback,
    [lang],
  );
}
export function MenuText({ id, field, children }: { id: string; field: "name" | "description" | "line"; children: string }) {
  const m = useMenuText();
  return <>{m(id, field, children)}</>;
}

/** Language switch (pills), used in the burger menu. */
export function LangSwitch({ className = "", tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  const { lang, setLang } = useLang();
  return (
    <div role="radiogroup" aria-label="Language" className={`flex flex-wrap justify-center gap-2 ${className}`}>
      {LANGS.map((l) => (
        <button key={l.code} role="radio" aria-checked={lang === l.code} onClick={() => setLang(l.code)}
          className={`min-h-11 rounded-full px-4 py-2.5 text-sm font-medium transition ${tone === "light" ? (lang === l.code ? "bg-sea-950 text-white" : "bg-sand-50 text-sea-950 ring-1 ring-sand-200 hover:bg-sand-100") : lang === l.code ? "bg-white text-sea-950" : "bg-white/10 text-white hover:bg-white/20"}`}>
          {l.label}
        </button>
      ))}
    </div>
  );
}
