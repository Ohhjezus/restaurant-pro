"use client";

import { useEffect, useRef, useState } from "react";
import { tasteForChat } from "@/lib/taste";
import { useLang, useT } from "@/i18n";
import { useBrand } from "@/components/BrandProvider";

type Msg = { role: "user" | "assistant"; content: string };
type Pending = Record<string, unknown> | null;


// Any element with data-open-chat="message" opens the chat (and sends the message if given).
export function ChatWidget({ startOpen = false }: { startOpen?: boolean }) {
  const t = useT();
  const { lang } = useLang();
  const brand = useBrand();
  const brandRef = useRef(brand.id);
  brandRef.current = brand.id;
  const tRef = useRef(t);
  tRef.current = t;
  const langRef = useRef(lang);
  langRef.current = lang;
  const STARTERS = brand.chat.starters;
  const starters = lang === "en" || brand.id !== "sunset" ? STARTERS : [...STARTERS.slice(0, 3), "Can you recommend some dishes for me?"];
  const [open, setOpen] = useState(startOpen);
  // The floating button stays hidden on arrival and slides up once the visitor starts scrolling.
  const [revealed, setRevealed] = useState(startOpen);
  useEffect(() => {
    if (revealed) return;
    const onScroll = () => { if (window.scrollY > 120) setRevealed(true); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [revealed]);
  const [msgs, setMsgs] = useState<Msg[]>([
    { role: "assistant", content: brand.chat.greeting },
  ]);
  // A different restaurant (e.g. moving between the demo and a client preview) starts a fresh conversation.
  const firstBrand = useRef(brand.id);
  useEffect(() => {
    if (firstBrand.current === brand.id) return;
    firstBrand.current = brand.id;
    setMsgs([{ role: "assistant", content: brand.chat.greeting }]);
    setPending(null);
  }, [brand]);
  const [pending, setPending] = useState<Pending>(null);
  const [busy, setBusy] = useState(false);
  const [text, setText] = useState("");
  const logRef = useRef<HTMLDivElement>(null);
  // Phones: full-screen chat sized to the visible area above the keyboard (iOS visualViewport).
  const [phoneBox, setPhoneBox] = useState<{ h: number; t: number } | null>(null);
  useEffect(() => {
    if (!open) { setPhoneBox(null); return; }
    const mq = window.matchMedia("(max-width: 639px)");
    const v = window.visualViewport;
    if (!mq.matches) return;
    const update = () => setPhoneBox({ h: v ? v.height : window.innerHeight, t: v ? v.offsetTop : 0 });
    update();
    v?.addEventListener("resize", update);
    v?.addEventListener("scroll", update);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { v?.removeEventListener("resize", update); v?.removeEventListener("scroll", update); document.body.style.overflow = prev; };
  }, [open]);
  const msgsRef = useRef(msgs);
  msgsRef.current = msgs;

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs, busy, pending]);

  async function call(body: unknown): Promise<{ reply: string; pending?: Pending }> {
    try {
      const r = await fetch("/api/chat", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ ...(body as object), taste: tasteForChat(), lang: langRef.current, brand: brandRef.current }) });
      return await r.json();
    } catch {
      return { reply: tRef.current("Connection problem — please try again.") };
    }
  }

  async function send(raw: string) {
    const t = raw.trim();
    if (!t || busy) return;
    setPending(null);
    const next: Msg[] = [...msgsRef.current, { role: "user", content: t }];
    setMsgs(next);
    setBusy(true);
    const data = await call({ messages: next.slice(1) });
    setMsgs((m) => [...m, { role: "assistant", content: data.reply }]);
    if (data.pending) setPending(data.pending);
    setBusy(false);
  }

  async function confirm() {
    if (!pending || busy) return;
    const p = pending;
    setPending(null);
    setBusy(true);
    const data = await call({ confirm: true, pending: p });
    setMsgs((m) => [...m, { role: "assistant", content: data.reply }]);
    setBusy(false);
  }

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>("[data-open-chat]");
      if (!el) return;
      e.preventDefault();
      setOpen(true);
      setRevealed(true);
      const m = el.dataset.openChat;
      if (m) setTimeout(() => send(tRef.current(m)), 50);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <button
        data-chat-launcher
        onClick={() => setOpen(!open)}
        className={`fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full font-semibold text-white shadow-xl transition-all duration-500 ${revealed || open ? "" : "pointer-events-none translate-y-[160%] opacity-0"} ${open ? "bg-sea-900 shadow-black/30 hover:bg-sea-800 max-sm:pointer-events-none max-sm:scale-75 max-sm:opacity-0" : "bg-sun-500 text-on-cta shadow-sun-600/30 hover:bg-sun-600"}`}
        aria-expanded={open}
        aria-label={open ? t("Close chat") : t("Open chat")}
      >
        {/* Icon morphs: chat bubble ↔ ✕ (like the burger) */}
        <span aria-hidden className="relative block h-6 w-6">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`absolute inset-0 transition-all duration-300 ${open ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100"}`}><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z" /></svg>
          <span className={`absolute left-0 top-1/2 h-0.5 w-6 rounded bg-current transition-all duration-300 ${open ? "rotate-45 opacity-100" : "rotate-0 opacity-0"}`} />
          <span className={`absolute left-0 top-1/2 h-0.5 w-6 rounded bg-current transition-all duration-300 ${open ? "-rotate-45 opacity-100" : "rotate-0 opacity-0"}`} />
        </span>
      </button>

      {/* Always rendered so it can animate: grows out of the button like the burger menu */}
      {(
        <div
          aria-hidden={!open}
          inert={!open}
          style={phoneBox ? { top: phoneBox.t, height: phoneBox.h, bottom: "auto" } : undefined}
          className={`fixed bottom-[5.5rem] right-3 z-[57] flex h-[min(600px,calc(100dvh-7.5rem))] w-[min(400px,calc(100vw-1.5rem))] origin-bottom-right flex-col overflow-hidden rounded-3xl bg-card max-sm:left-0 max-sm:right-0 max-sm:w-full max-sm:rounded-none shadow-2xl ring-1 ring-black/5 transition-[clip-path,opacity,transform] duration-500 ease-out sm:right-5 ${
            open ? "pointer-events-auto translate-y-0 opacity-100 [clip-path:circle(150%_at_100%_100%)]" : "pointer-events-none translate-y-4 opacity-0 [clip-path:circle(0%_at_100%_100%)]"
          }`}
        >
          <div className={`flex items-center gap-3 px-5 py-4 text-white ${brand.id === "sunset" ? "bg-sea-900" : "bg-sea-950"}`}>
            <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white/15 text-lg">
              {brand.chat.avatar.startsWith("/") ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={brand.chat.avatar} alt="" className="h-7 w-7 object-contain" />
              ) : brand.chat.avatar}
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-display truncate text-lg leading-tight">{brand.chat.name}</p>
              <p className={`truncate text-xs ${brand.id === "sunset" ? "text-emerald-300" : "text-gold"}`}>{brand.id !== "sunset" && <span aria-hidden className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-emerald-400 align-middle" />}{t(brand.chat.subtitle)}</p>
            </div>
            <button onClick={() => setOpen(false)} aria-label={t("Close chat")} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-lg transition hover:bg-white/20 sm:hidden">✕</button>
          </div>

          <div ref={logRef} role="log" aria-live="polite" aria-label={t("Conversation")} className="flex-1 space-y-3 overflow-y-auto bg-sand-50 p-4">
            {msgs.map((m, i) => (
              <p
                key={i}
                className={`w-fit max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 text-[15px] leading-snug ${
                  m.role === "user" ? "ml-auto rounded-br-sm bg-sun-500 text-on-cta" : "rounded-bl-sm bg-card text-ink-900 ring-1 ring-sand-200"
                }`}
              >
                {i === 0 && m.role === "assistant" ? t(m.content) : m.content}
              </p>
            ))}
            {busy && (
              <p className="flex w-fit items-center gap-1 rounded-2xl rounded-bl-sm bg-card px-4 py-3.5 ring-1 ring-sand-200">
                <span className="sr-only">{t("typing…")}</span>
                {[0, 150, 300].map((d) => <span key={d} aria-hidden style={{ animationDelay: `${d}ms` }} className="h-1.5 w-1.5 animate-bounce rounded-full bg-ink-600/60" />)}
              </p>
            )}
            {pending && !busy && (
              <div className="flex flex-wrap gap-2">
                <button onClick={confirm} className="rounded-full bg-leaf-600 px-4 py-2.5 text-sm font-semibold text-white hover:opacity-90">{t(brand.chat.confirm)}</button>
                <button onClick={() => send("I want to change something")} className="rounded-full bg-card px-4 py-2.5 text-sm ring-1 ring-sand-200">{t("✏️ Change")}</button>
              </div>
            )}
            {msgs.length === 1 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {starters.map((s) => (
                  <button key={s} onClick={() => send(t(s))} className="rounded-full bg-card px-3.5 py-2.5 text-sm text-ink-900 ring-1 ring-sand-200 transition hover:bg-sand-100">{t(s)}</button>
                ))}
              </div>
            )}
          </div>

          <form
            className="flex gap-2 border-t border-sand-200 p-3 max-sm:pb-[max(0.75rem,env(safe-area-inset-bottom))]"
            onSubmit={(e) => { e.preventDefault(); const t = text; setText(""); send(t); }}
          >
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              maxLength={500}
              placeholder={t("Type a message…")}
              className="min-w-0 flex-1 rounded-full bg-sand-50 px-4 py-3 text-base outline-none ring-1 ring-sand-200 focus:ring-sun-500"
            />
            <button className="flex w-12 shrink-0 items-center justify-center rounded-full bg-sun-500 text-on-cta transition hover:bg-sun-600" aria-label={t("Send")}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </button>
          </form>
        </div>
      )}
    </>
  );
}
