"use client";
import { useEffect, useId, useState } from "react";
import { useT } from "@/i18n";
import { useBrand } from "@/components/BrandProvider";

// Form-based table / event request. Uses the same backend as the chat confirm step
// (/api/chat with confirm:true → server validates and stores, returns a reference).
const SEATING = ["No preference", "On the sand", "Poolside deck", "Terrace", "Air-con room"];
const EVENTS = ["Birthday", "Sunset party", "Company dinner", "Other celebration"];

const bkkToday = () => new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 10);
const times = () => {
  const out: string[] = [];
  for (let m = 11 * 60; m <= 22 * 60; m += 30) out.push(`${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`);
  return out;
};

type Errors = Partial<Record<"date" | "time" | "guests" | "name" | "phone", string>>;

export function BookingForm() {
  const t = useT();
  const brand = useBrand();
  const soft = brand.id === "pink-salmon"; // bright & airy: a faint shadow instead of a heavy one
  const uid = useId();
  const [kind, setKind] = useState<"table" | "event">("table");
  useEffect(() => { if (new URLSearchParams(location.search).get("type") === "event") setKind("event"); }, []);
  const [f, setF] = useState({ date: bkkToday(), time: "18:00", guests: 2, seating: SEATING[0], event: EVENTS[0], name: "", phone: "", notes: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [result, setResult] = useState("");

  function validate(): Errors {
    const e: Errors = {};
    if (!f.date || f.date < bkkToday()) e.date = t("Please choose today or a later date.");
    if (!f.time) e.time = t("Please choose a time.");
    if (!Number.isInteger(f.guests) || f.guests < 1 || f.guests > 300) e.guests = t("Please enter the number of guests.");
    if (f.name.trim().length < 2) e.name = t("Please enter your name.");
    if (f.phone.replace(/\D/g, "").length < 8) e.phone = t("Please enter a phone number we can reach you on.");
    return e;
  }

  async function submit(ev: React.FormEvent) {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) {
      document.getElementById(`${uid}-${Object.keys(e)[0]}`)?.focus();
      return;
    }
    setState("sending");
    const notes = [
      kind === "event" ? `Event enquiry: ${f.event}` : "",
      f.seating !== SEATING[0] ? `Seating: ${f.seating}` : "",
      f.notes.trim(),
    ].filter(Boolean).join(" · ");
    try {
      const r = await fetch("/api/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ confirm: true, brand: brand.id, pending: { name: f.name.trim(), phone: f.phone.trim(), date: f.date, time: f.time, guests: f.guests, notes } }),
      });
      const data = (await r.json()) as { reply?: string; booking?: { id: string } };
      if (!r.ok || !data.booking) { setResult(data.reply || t("Something went wrong")); setState("error"); return; }
      setResult(data.booking.id);
      setState("done");
      setTimeout(() => document.getElementById(`${uid}-done`)?.scrollIntoView({ behavior: "smooth", block: "center" }), 50);
    } catch {
      setResult(t("Connection problem — please try again."));
      setState("error");
    }
  }

  const field = "mt-1.5 w-full rounded-2xl bg-card px-4 py-3 text-base text-ink-900 ring-1 ring-sand-200 outline-none transition focus:ring-2 focus:ring-sun-500 aria-[invalid=true]:ring-2 aria-[invalid=true]:ring-red-600";
  const label = "block text-sm font-medium text-ink-900 max-lg:relative";
  // Phones/tablets: one flat look for every select (iOS draws its own bubbly control otherwise).
  const sel = "max-lg:min-h-[3.125rem] max-lg:appearance-none max-lg:pr-10";
  const chevron = <svg aria-hidden width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="pointer-events-none absolute right-4 top-[2.75rem] text-ink-600 lg:hidden"><path d="M3 5l4 4 4-4" /></svg>;
  const err = (k: keyof Errors) => errors[k] ? <p id={`${uid}-${k}-err`} className="mt-1.5 text-sm text-red-700 dark:text-red-300">{errors[k]}</p> : null;
  const a11y = (k: keyof Errors) => ({ id: `${uid}-${k}`, "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `${uid}-${k}-err` : undefined });

  if (state === "done") {
    return (
      <div id={`${uid}-done`} role="status" className={`scroll-mt-24 rounded-[2rem] bg-card p-7 text-ink-900 ring-1 ring-sand-200 md:p-9 ${soft ? "" : "shadow-2xl"}`}>
        <p className="eyebrow">{kind === "event" ? t("Enquiry sent") : t("Request sent")}</p>
        <h2 className="mt-2 text-3xl font-semibold md:text-4xl">{t("Thank you, {name}.", { name: f.name.trim().split(" ")[0] })}</h2>
        <p className="mt-4 text-ink-600">{t("{guests} guests · {date} at {time}", { guests: f.guests, date: f.date, time: f.time })}</p>
        <p className="mt-1 text-ink-600">{t("Reference")}: <b className="font-semibold text-ink-900">{result}</b></p>
        <p className="mt-5 rounded-2xl bg-sand-100 p-4 text-sm text-ink-600">{t("The team will contact you on {phone} to confirm. This is a request, not a confirmed booking yet.", { phone: f.phone.trim() })}</p>
        <button onClick={() => { setState("idle"); setF({ ...f, name: "", phone: "", notes: "" }); }} className="mt-6 rounded-full px-6 py-3 font-semibold text-ink-900 ring-1 ring-ink-900/30 transition hover:bg-sand-100">{t("Make another request")}</button>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={submit} className={`rounded-[2rem] bg-card p-6 text-ink-900 ring-1 ring-sand-200 md:p-8 ${soft ? "shadow-[0_24px_60px_-30px_rgb(20_44_50/0.25)]" : "shadow-2xl"}`}>
      <div role="group" aria-label={t("Request type")} className="grid grid-cols-2 rounded-full bg-sand-100 p-1 text-sm font-semibold">
        {(["table", "event"] as const).map((k) => (
          <button key={k} type="button" aria-pressed={kind === k} onClick={() => setKind(k)} className={`min-h-11 rounded-full transition ${kind === k ? "bg-sea-950 text-white shadow" : "text-ink-600 hover:text-ink-900"}`}>
            {k === "table" ? t("Table") : t("Event")}
          </button>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4">
        <label className={`${label} col-span-2 sm:col-span-1`}>{t("Date")}
          <input type="date" min={bkkToday()} value={f.date} onChange={(e) => setF({ ...f, date: e.target.value })} className={`${field} max-lg:min-h-[3.125rem] [&::-webkit-date-and-time-value]:text-left`} {...a11y("date")} />
          {err("date")}
        </label>
        <label className={label}>{t("Time")}
          <select value={f.time} onChange={(e) => setF({ ...f, time: e.target.value })} className={`${field} ${sel}`} {...a11y("time")}>
            {times().map((x) => <option key={x}>{x}</option>)}
          </select>{chevron}
          {err("time")}
        </label>
        <label className={label}>{t("Guests")}
          <input type="number" inputMode="numeric" min={1} max={300} value={f.guests} onChange={(e) => setF({ ...f, guests: Math.floor(Number(e.target.value)) })} className={field} {...a11y("guests")} />
          {err("guests")}
        </label>
        {kind === "event" ? (
          <label className={`${label} col-span-2 sm:col-span-1`}>{t("Occasion")}
            <select value={f.event} onChange={(e) => setF({ ...f, event: e.target.value })} className={`${field} ${sel}`}>
              {EVENTS.map((x) => <option key={x} value={x}>{t(x)}</option>)}
            </select>{chevron}
          </label>
        ) : (
          <label className={`${label} col-span-2 sm:col-span-1`}>{t("Seating preference")}
            <select value={f.seating} onChange={(e) => setF({ ...f, seating: e.target.value })} className={`${field} ${sel}`}>
              {SEATING.map((x) => <option key={x} value={x}>{t(x)}</option>)}
            </select>{chevron}
          </label>
        )}
        <label className={`${label} col-span-2`}>{t("Your name")}
          <input value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} autoComplete="name" className={field} {...a11y("name")} />
          {err("name")}
        </label>
        <label className={`${label} col-span-2`}>{t("Phone number")}
          <input type="tel" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} autoComplete="tel" placeholder="+66 …" className={field} {...a11y("phone")} />
          {err("phone")}
        </label>
        <label className={`${label} col-span-2`}>{kind === "event" ? t("Tell us about your event") : t("Notes (optional)")}
          <textarea rows={3} maxLength={300} value={f.notes} onChange={(e) => setF({ ...f, notes: e.target.value })} className={`${field} resize-none`} placeholder={kind === "event" ? t("Budget, music, decorations, dietary needs…") : t("Allergies, high chair, special occasion…")} />
        </label>
      </div>

      {state === "error" && <p role="alert" className="mt-4 rounded-2xl bg-red-50 p-3 text-sm text-red-800 dark:bg-red-950/40 dark:text-red-200">{result}</p>}

      <button type="submit" disabled={state === "sending"} className="mt-6 w-full rounded-full bg-sun-500 px-6 py-4 font-semibold text-on-cta transition hover:bg-sun-600 disabled:opacity-60">
        {state === "sending" ? t("Sending…") : kind === "event" ? t("Send event enquiry") : t("Send table request")}
      </button>
      <p className="mt-3 text-center text-xs text-ink-600">{t("Requests are confirmed by the team. Opening hours are still being confirmed for this preview.")}</p>
    </form>
  );
}
