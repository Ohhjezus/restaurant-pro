"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useMemo, useState } from "react";
import { dishes, restaurant, type Opts } from "@/data/restaurant";
import { useCart, type SavedOrder } from "@/components/CartProvider";
import { recordOrder } from "@/lib/taste";
import { useLang, useMenuText, useT } from "@/i18n";
import { useBrand } from "@/components/BrandProvider";

type Step = "cart" | "details" | "payment" | "done";

const bkkToday = () => new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 10);
const LOCALE = { en: "en-GB", th: "th-TH", zh: "zh-CN", ru: "ru-RU" } as const;

// hoursKnown=false (client preview): opening hours are not confirmed, so offer a neutral 11:00–22:00 range and mark days as requests.
function timeSlots(date: string, hoursKnown = true) {
  const dow = new Date(`${date}T00:00:00Z`).getUTCDay();
  const h = hoursKnown ? restaurant.hours.find((x) => x.dow === dow) : { open: "11:00", close: "23:00" };
  if (!h?.open || !h.close) return [];
  const toM = (t: string) => +t.slice(0, 2) * 60 + +t.slice(3);
  const out: string[] = [];
  const nowBkk = new Date(Date.now() + 7 * 3600e3);
  const nowM = date === bkkToday() ? nowBkk.getUTCHours() * 60 + nowBkk.getUTCMinutes() + 60 : -1;
  for (let m = toM(h.open); m <= toM(h.close) - (hoursKnown ? restaurant.lastBookingBeforeCloseMin : 60); m += 30) {
    if (m > nowM) out.push(`${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`);
  }
  return out;
}

export function CartDrawer() {
  const t = useT();
  const brand = useBrand();
  const hoursKnown = brand.hoursConfirmed;
  const { lang } = useLang();
  const mt = useMenuText();
  const fmtDate = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString(LOCALE[lang], { weekday: "short", day: "numeric", month: "short" });
  const fmtTime = (iso: string) => new Date(iso).toLocaleTimeString(LOCALE[lang], { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Bangkok" });
  const optsText = (o: Opts) => Object.entries(o).map(([k, v]) => (k === "sugar" ? t("{v} sugar", { v }) : t(v))).join(" · ");
  const { drawer, closeDrawer, openDrawer, items, total, setQty, clear, orders, saveOrder } = useCart();
  const [step, setStep] = useState<Step>("cart");
  const [allergyCheck, setAllergyCheck] = useState(false);
  // Allergens in the cart, grouped: "shellfish" → ["Tom Yum Goong", "Pad Thai with Prawns"]
  const allergenMap: Record<string, string[]> = {};
  for (const x of items) {
    const d = dishes.find((y) => y.id === x.item.id);
    for (const a of d?.allergens || []) { allergenMap[a] ||= []; if (!allergenMap[a].includes(d!.name)) allergenMap[a].push(d!.name); }
  }
  const [form, setForm] = useState({ name: "", phone: "", date: bkkToday(), time: "", guests: 2, notes: "" });
  const [payment, setPayment] = useState<"restaurant" | "promptpay">("restaurant");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [placed, setPlaced] = useState<SavedOrder | null>(null);
  const [, tick] = useState(0);

  const dates = useMemo(() => Array.from({ length: 14 }, (_, i) => new Date(Date.now() + 7 * 3600e3 + i * 86400e3).toISOString().slice(0, 10)), []);
  const slots = timeSlots(form.date, hoursKnown);

  useEffect(() => {
    if (!drawer) return;
    if (drawer === "cart") setStep(items.length ? "cart" : "cart");
    setError("");
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeDrawer();
    window.addEventListener("keydown", onKey);
    const t = setInterval(() => tick((n) => n + 1), 30000);
    return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", onKey); clearInterval(t); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [drawer]);

  useEffect(() => { if (!slots.includes(form.time)) setForm((f) => ({ ...f, time: slots[0] || "" })); // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [form.date]);

  if (!drawer) return null;

  async function placeOrder() {
    setBusy(true); setError("");
    try {
      const r = await fetch("/api/order", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...form, brand: brand.id, payment, items: items.map((x) => ({ id: x.item.id, qty: x.qty, options: x.opts })) }),
      });
      const data = await r.json();
      if (!r.ok) throw new Error(data.error || "Could not place the order");
      const o: SavedOrder = { ...data.order, token: data.token };
      recordOrder(items.map((x) => ({ id: x.item.id, qty: x.qty })));
      saveOrder(o); setPlaced(o); clear(); setStep("done");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    }
    setBusy(false);
  }

  async function cancel(o: SavedOrder) {
    setBusy(true); setError("");
    try {
      const r = await fetch("/api/order/cancel", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ id: o.id, token: o.token }) });
      const data = await r.json();
      if (!r.ok) throw new Error(data.error || "Could not cancel");
      saveOrder({ ...o, status: "cancelled" });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    }
    setBusy(false);
  }

  const canCancel = (o: SavedOrder) => o.status === "confirmed" && Date.now() < Date.parse(o.cancelUntil);
  const field = "w-full rounded-2xl bg-sand-50 px-4 py-3 outline-none ring-1 ring-sand-200 focus:ring-sun-500";
  const detailsOk = form.name.trim().length > 1 && form.phone.trim().length > 5 && !!form.time && form.guests >= 1;

  return (
    <div className="fixed inset-0 z-[65] bg-black/50 backdrop-blur-sm" onClick={closeDrawer}>
      <aside className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-card shadow-2xl" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="flex items-center justify-between border-b border-sand-200 px-5 py-4">
          <div className="flex gap-1 rounded-full bg-sand-100 p-1 text-sm font-medium">
            <button onClick={() => { openDrawer("cart"); if (step === "done") setStep("cart"); }} className={`rounded-full px-4 py-1.5 ${drawer === "cart" ? "bg-card shadow" : "text-ink-600"}`}>{t("Cart")}</button>
            <button onClick={() => openDrawer("orders")} className={`rounded-full px-4 py-1.5 ${drawer === "orders" ? "bg-card shadow" : "text-ink-600"}`}>My orders{orders.length ? ` (${orders.length})` : ""}</button>
          </div>
          <button onClick={closeDrawer} className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-sand-100" aria-label={t("Close")}>✕</button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {drawer === "orders" ? (
            orders.length === 0 ? (
              <p className="py-16 text-center text-ink-600">{t("No orders yet.")}</p>
            ) : (
              <div className="space-y-4">
                {orders.map((o) => (
                  <div key={o.id} className="rounded-3xl p-5 ring-1 ring-sand-200">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-semibold">Order {o.id}</p>
                        <p className="text-sm text-ink-600">{fmtDate(o.date)} · {o.time} · {t("{n} guests", { n: o.guests })}</p>
                      </div>
                      <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${o.status === "confirmed" ? "bg-leaf-100 text-leaf-600" : "bg-sand-200 text-ink-600"}`}>{o.status === "confirmed" ? t("Confirmed") : t("Cancelled")}</span>
                    </div>
                    <p className="mt-3 text-sm">{o.items.map((i) => `${i.qty}× ${i.name}`).join(", ")}</p>
                    <p className="mt-1 text-sm font-semibold">฿{o.total} · {o.payment === "promptpay" ? "PromptPay (demo)" : "Pay at restaurant"}</p>
                    {o.status === "confirmed" && (
                      canCancel(o) ? (
                        <button disabled={busy} onClick={() => cancel(o)} className="mt-4 w-full rounded-full py-2.5 text-sm font-semibold text-red-600 ring-1 ring-red-200 hover:bg-red-50 disabled:opacity-50">
                          {t("Cancel order · free until {time}", { time: fmtTime(o.cancelUntil) })}
                        </button>
                      ) : (
                        <p className="mt-4 rounded-2xl bg-sand-50 p-3 text-xs text-ink-600">Cancellation closed (less than 30 minutes before your booking). {brand.phone ? `Please call us: ${brand.phone.label}` : "Please message us in the chat."}</p>
                      )
                    )}
                  </div>
                ))}
                {error && <p className="rounded-2xl bg-red-50 p-3 text-sm text-red-700">{t(error)}</p>}
              </div>
            )
          ) : step === "done" && placed ? (
            <div className="py-6 text-center">
              <p className="text-5xl">🎉</p>
              <h2 className="mt-3 text-3xl font-semibold">{t("Order confirmed!")}</h2>
              <p className="mt-2 text-ink-600"><b>{t("Order {id}", { id: placed.id })}</b> · {t("{date} at {time}", { date: fmtDate(placed.date), time: placed.time })} · {t("{n} guests", { n: placed.guests })}</p>
              <p className="mt-1 font-semibold">Total ฿{placed.total}</p>
              <p className="mt-4 rounded-2xl bg-sand-50 p-4 text-sm text-ink-600">{t("You can cancel for free until")} <b>{fmtTime(placed.cancelUntil)}</b>{hoursKnown ? " (30 minutes before your booking)" : ""} in “My orders”.</p>
              <button onClick={() => openDrawer("orders")} className="mt-6 w-full rounded-full bg-sea-900 py-3.5 font-semibold text-white">{t("View my orders")}</button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center text-ink-600">
              <p className="text-4xl">🛒</p>
              <p className="mt-3">{t("Your cart is empty.")}</p>
              <a href="/menu/" onClick={closeDrawer} className="mt-5 inline-block rounded-full bg-sun-500 px-6 py-3 font-semibold text-on-cta">{t("Browse the menu")}</a>
            </div>
          ) : step === "cart" ? (
            <div className="space-y-3">
              {items.map(({ key, item: dish, opts, qty }) => (
                <div key={key} className="flex items-center gap-3 rounded-2xl p-2 ring-1 ring-sand-200">
                  {dish.photo ? <img src={dish.photo.replace("w=900", "w=200")} alt="" className="h-16 w-16 rounded-xl object-cover" /> : <span className="flex h-16 w-16 items-center justify-center rounded-xl bg-sea-100 text-2xl">🥤</span>}
                  <div className="flex-1">
                    <p className="font-semibold leading-tight">{mt(dish.id, "name", dish.name)}</p>
                    {Object.keys(opts).length > 0 && <p className="text-xs text-ink-600">{optsText(opts)}</p>}
                    <p className="text-sm text-accent-text">฿{dish.price * qty}</p>
                  </div>
                  <div className="flex items-center rounded-full ring-1 ring-sand-200">
                    <button onClick={() => setQty(key, qty - 1)} className="h-9 w-9" aria-label="Less">−</button>
                    <span className="w-6 text-center text-sm font-semibold">{qty}</span>
                    <button onClick={() => setQty(key, qty + 1)} className="h-9 w-9" aria-label="More">+</button>
                  </div>
                </div>
              ))}
              <p className="pt-2 text-xs text-ink-600">{hoursKnown ? t("Your dishes are prepared for your table booking. Free cancellation until 30 minutes before your booking time.") : t("Pre-ordered dishes are added to your table request. You can cancel it in My orders.")}</p>
            </div>
          ) : step === "details" ? (
            <div className="space-y-4">
              <h2 className="text-2xl font-semibold">{t("Your table")}</h2>
              {!hoursKnown && <p className="rounded-2xl bg-sand-100 p-3 text-sm text-ink-600">{t("Preview: opening hours are still being confirmed, so this is a request — the team will confirm your time.")}</p>}
              <div>
                <p className="mb-2 text-sm font-medium">{t("Date")}</p>
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {dates.map((d) => {
                    const closed = timeSlots(d, hoursKnown).length === 0;
                    return (
                      <button key={d} disabled={closed} onClick={() => setForm({ ...form, date: d })} className={`shrink-0 rounded-2xl px-3 py-2 text-sm ${form.date === d ? "bg-sea-900 text-white" : "bg-sand-50 ring-1 ring-sand-200"} disabled:opacity-35`}>
                        {fmtDate(d)}{closed ? ` · ${t("Closed")}` : ""}
                      </button>
                    );
                  })}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <label className="text-sm font-medium">{t("Time")}
                  <select value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} className={`${field} mt-1`}>
                    {slots.map((s) => <option key={s}>{s}</option>)}
                  </select>
                </label>
                <label className="text-sm font-medium">{t("Guests")}
                  <select value={form.guests} onChange={(e) => setForm({ ...form, guests: +e.target.value })} className={`${field} mt-1`}>
                    {Array.from({ length: restaurant.maxOnlineGuests }, (_, i) => i + 1).map((n) => <option key={n} value={n}>{n}</option>)}
                  </select>
                </label>
              </div>
              <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder={t("Your name")} className={field} autoComplete="name" />
              <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder={t("Phone number")} className={field} type="tel" autoComplete="tel" />
              <textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder={t("Notes (allergies, sea-view table…)")} className={field} rows={2} />
            </div>
          ) : (
            <div className="space-y-4">
              <h2 className="text-2xl font-semibold">{t("Payment")}</h2>
              {[
                { id: "restaurant" as const, title: "Pay at the restaurant", sub: "Cash, card or QR when you arrive" },
                { id: "promptpay" as const, title: "PromptPay QR", sub: "Demo only — no real payment is taken" },
              ].map((p) => (
                <button key={p.id} onClick={() => setPayment(p.id)} className={`flex w-full items-center gap-3 rounded-2xl p-4 text-left ring-2 ${payment === p.id ? "ring-sun-500" : "ring-sand-200"}`}>
                  <span className={`h-5 w-5 rounded-full border-2 ${payment === p.id ? "border-sun-500 bg-sun-500" : "border-sand-200"}`} />
                  <span><b>{t(p.title)}</b><br /><span className="text-sm text-ink-600">{t(p.sub)}</span></span>
                </button>
              ))}
              {payment === "promptpay" && (
                <div className="rounded-2xl bg-sand-50 p-5 text-center">
                  <div className="mx-auto grid h-40 w-40 grid-cols-8 gap-0.5 rounded-xl bg-card p-3 ring-1 ring-sand-200" aria-label={t("Sample QR code")}>
                    {Array.from({ length: 64 }, (_, i) => <span key={i} className={(i * 37 + (i >> 3) * 11) % 5 < 2 ? "bg-ink-900" : ""} />)}
                  </div>
                  <p className="mt-3 text-sm font-semibold">{t("Sample QR · ฿{t}", { t: total })}</p>
                  <p className="text-xs text-ink-600">{t("This is a demo. A real shop connects its PromptPay or card provider here.")}</p>
                </div>
              )}
              <div className="rounded-2xl bg-sand-50 p-4 text-sm">
                <p><b>{fmtDate(form.date)} · {form.time}</b> · {t("{n} guests", { n: form.guests })} · {form.name}</p>
                <p className="mt-1 text-ink-600">{items.map((x) => `${x.qty}× ${mt(x.item.id, "name", x.item.name)}${Object.keys(x.opts).length ? ` (${optsText(x.opts)})` : ""}`).join(", ")}</p>
                {hoursKnown && <p className="mt-2 text-xs text-ink-600">Free cancellation until 30 minutes before {form.time}.</p>}
              </div>
              {error && <p className="rounded-2xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
            </div>
          )}
        </div>

        {/* Footer actions */}
        {drawer === "cart" && items.length > 0 && step !== "done" && (
          <div className="border-t border-sand-200 p-5">
            <div className="mb-3 flex justify-between text-lg"><span>{t("Total")}</span><b>฿{total}</b></div>
            <div className="flex gap-2">
              {step !== "cart" && <button onClick={() => setStep(step === "payment" ? "details" : "cart")} className="rounded-full px-5 py-3.5 font-semibold ring-1 ring-sand-200">{t("Back")}</button>}
              {step === "cart" && <button onClick={() => setAllergyCheck(true)} className="flex-1 rounded-full bg-sun-500 py-3.5 font-semibold text-on-cta hover:bg-sun-600">{t("Order →")}</button>}
              {step === "details" && <button disabled={!detailsOk} onClick={() => setStep("payment")} className="flex-1 rounded-full bg-sun-500 py-3.5 font-semibold text-on-cta hover:bg-sun-600 disabled:opacity-40">{t("Continue to payment →")}</button>}
              {step === "payment" && <button disabled={busy} onClick={placeOrder} className="flex-1 rounded-full bg-leaf-600 py-3.5 font-semibold text-white disabled:opacity-50">{busy ? t("Placing order…") : payment === "promptpay" ? t("I've paid · Place order") : t("Place order · ฿{t}", { t: total })}</button>}
            </div>
          </div>
        )}
      </aside>

      {allergyCheck && (
        <div className="fixed inset-0 z-[80] flex items-end justify-center bg-black/60 backdrop-blur-sm sm:items-center sm:p-6" role="alertdialog" aria-modal="true" aria-label="Allergy check" onClick={(e) => e.stopPropagation()}>
          <div className="max-h-[92dvh] w-full max-w-md overflow-y-auto rounded-t-[2rem] bg-card p-6 text-ink-900 sm:rounded-[2rem]">
            <p className="text-3xl">⚠️</p>
            <h2 className="mt-2 text-2xl font-semibold">{t("Before you order: allergies")}</h2>
            {Object.keys(allergenMap).length ? (
              <>
                <p className="mt-2 text-sm text-ink-600">{t("Your order contains:")}</p>
                <ul className="mt-3 space-y-2">
                  {Object.entries(allergenMap).map(([a, names]) => (
                    <li key={a} className="rounded-xl bg-sun-300/25 px-3 py-2 text-sm"><b className="font-semibold capitalize">{a}</b> — {names.join(", ")}</li>
                  ))}
                </ul>
              </>
            ) : (
              <p className="mt-2 text-sm text-ink-600">{hoursKnown ? t("None of the common allergens are listed for your dishes.") : t("Allergen details are not listed on this menu — please tell us about any food allergy before ordering.")}</p>
            )}
            <p className="mt-4 text-sm text-ink-600">{t("Our kitchen also handles peanuts, shellfish, fish, egg, soy and gluten, so traces are possible. If you have an allergy, tell us and the kitchen will leave it out or suggest a safe swap.")}</p>
            <div className="mt-6 grid gap-2">
              <button onClick={() => { setAllergyCheck(false); setStep("details"); }} className="rounded-full bg-sun-500 py-3.5 font-semibold text-on-cta hover:bg-sun-600">{t("✓ I understand — continue")}</button>
              <button onClick={() => { setAllergyCheck(false); setForm((f) => ({ ...f, notes: f.notes.startsWith("Allergy:") ? f.notes : `Allergy: ${f.notes}` })); setStep("details"); }} className="rounded-full py-3 font-semibold text-sea-900 dark:text-ink-900 ring-1 ring-sand-200">{t("I have an allergy — add a note")}</button>
              <button onClick={() => setAllergyCheck(false)} className="py-2 text-sm text-ink-600">{t("Back to cart")}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
