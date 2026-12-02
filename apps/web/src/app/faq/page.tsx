import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { groupedHours } from "@/components/VisitBlock";
import { restaurant } from "@/data/restaurant";

export const metadata: Metadata = { title: "FAQ" };

const hours = groupedHours().map((g) => `${g.days}: ${g.label}`).join(" · ");

const groups: { title: string; items: { q: string; a: ReactNode }[] }[] = [
  {
    title: "Booking & orders",
    items: [
      { q: "How do I book a table?", a: <>Tap <b>Chat &amp; book</b> and tell our assistant the day, time and number of guests, in any language. It checks our hours and confirms in seconds. You can also call {restaurant.phone}.</> },
      { q: "How late can I book?", a: `Online bookings close ${restaurant.lastBookingBeforeCloseMin} minutes before closing time. For a later table, just call us.` },
      { q: "We're a big group. Can we book online?", a: `Online bookings are for up to ${restaurant.maxOnlineGuests} guests. For bigger groups or private dining, call us and we'll arrange it.` },
      { q: "Can I order food before I arrive?", a: "Yes. Tick the dishes on the menu (or tap a dish to choose the spice level) and confirm with your booking time. Your food is prepared for when you sit down." },
      { q: "Can I cancel or change my order?", a: "Yes. Open My orders from the menu (☰). Cancelling is free until 30 minutes before your booking." },
    ],
  },
  {
    title: "Food & allergies",
    items: [
      { q: "Do you have vegetarian dishes?", a: "Yes, look for 🌿 on the menu or use the Veg only filter. Many other dishes can be made without meat. Just ask." },
      { q: "I have a food allergy. What should I do?", a: "Every dish lists its ingredients, and before you order we show the allergens in your order. Tell us about your allergy and the kitchen will leave it out or suggest a safe swap. Our kitchen handles peanuts, shellfish, fish, egg, soy and gluten, so traces are possible." },
      { q: "Can I choose how spicy my food is?", a: "Of course. Every savoury dish can be made Not spicy, Mild, Medium or Thai hot. Slide the spice bar when you pre-order, or tell your server." },
      { q: "Do you have food for kids?", a: "Yes, there's a kids menu, and mild dishes such as fried rice, satay and fish & chips are popular with children." },
    ],
  },
  {
    title: "Your visit",
    items: [
      { q: "What are your opening hours?", a: hours },
      { q: "Is there parking?", a: "Yes, free parking behind the restaurant." },
      { q: "Can I get a sea-view table?", a: "Ask for one when you book. We'll do our best, but sea-view tables can't be guaranteed." },
      { q: "How can I pay?", a: "At the restaurant by card or Thai QR (PromptPay). Pre-orders can be paid at the restaurant." },
      { q: "Do your staff speak English?", a: "Yes, and our online assistant answers 24/7 in English, Thai, Chinese, Russian and many more languages." },
    ],
  },
];

export default function FaqPage() {
  return (
    <div className="bg-sand-50">
      <SiteHeader />
      <section className="bg-sea-950 px-5 pb-14 pt-32 text-center text-white">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-sun-300">Help</p>
        <h1 data-bar-title="FAQ" className="font-display mt-3 text-6xl font-semibold md:text-7xl">Questions?</h1>
        <p className="mx-auto mt-4 max-w-md text-white/75">Quick answers about booking, food and your visit.</p>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-14">
        {groups.map((g) => (
          <div key={g.title} className="mt-10 first:mt-0">
            <h2 className="font-display text-3xl font-semibold">{g.title}</h2>
            <div className="mt-4 divide-y divide-sand-200 rounded-3xl bg-white ring-1 ring-sand-200">
              {g.items.map((it) => (
                <details key={it.q} className="group px-5 py-4 [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                    {it.q}
                    <span aria-hidden className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sand-100 text-lg transition-transform duration-300 group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 leading-relaxed text-ink-600">{it.a}</p>
                </details>
              ))}
            </div>
          </div>
        ))}

        <div className="mt-14 rounded-3xl bg-sea-950 p-8 text-center text-white">
          <h2 className="font-display text-3xl font-semibold">Still have a question?</h2>
          <p className="mt-2 text-white/75">Our assistant replies instantly, any time, in your language.</p>
          <button data-open-chat="Hi! I have a question." className="mt-6 rounded-full bg-sun-500 px-6 py-3 font-semibold transition hover:bg-sun-600">💬 Ask us</button>
        </div>
      </section>
    </div>
  );
}
