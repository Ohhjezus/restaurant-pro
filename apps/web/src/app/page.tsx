/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { PhotoWindow } from "@/components/PhotoWindow";
import { SiteHeader } from "@/components/SiteHeader";
import { DishCard } from "@/components/DishCard";
import { dishes, photos, restaurant } from "@/data/restaurant";

const signature = dishes.filter((d) => d.tags.includes("signature")).slice(0, 4);

export default function Home() {
  return (
    <>
      <SiteHeader />
      {/* Hero — full-bleed photo, pinned while the page scrolls over it */}
      <section className="relative min-h-[92vh] overflow-hidden text-white [clip-path:inset(0)]">
        <img src={photos.hero} alt="Tables on a wooden deck overlooking the sea" className="fixed inset-0 h-[100lvh] w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-sea-950/70 via-sea-950/40 to-sea-950/85" />
        <div className="relative mx-auto flex min-h-[92vh] max-w-6xl flex-col justify-end px-5 pb-16 pt-32 md:pb-24">
          <p className="mb-5 inline-flex w-fit items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-sm backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-emerald-400" /> Open today 11:00 – 23:00 · Jomtien Beach
          </p>
          <h1 className="max-w-3xl text-5xl font-semibold leading-[1.02] md:text-8xl">
            Thai food at <span className="italic text-sun-300">golden hour.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/85 md:text-xl">
            Fresh seafood, family recipes and the best sunset on Jomtien Beach. Book in seconds — our assistant answers 24/7, in your language.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="/book/" data-open-chat="I would like to book a table" className="rounded-full bg-sun-500 px-8 py-4 text-lg font-semibold shadow-lg shadow-sun-600/40 transition hover:bg-sun-600">🍽 Book a table</a>
            <Link href="/menu/" className="rounded-full bg-white/15 px-8 py-4 text-lg font-semibold backdrop-blur-md transition hover:bg-white/25">View menu</Link>
            <a href={restaurant.phoneHref} className="rounded-full px-5 py-4 text-lg font-semibold text-white/90 hover:text-white">📞 Call</a>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="border-b border-sand-200 bg-white">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-5 py-8 text-center md:grid-cols-4">
          {[
            ["🌅", "Sunset sea view"],
            ["🦐", "Morning-market seafood"],
            ["🌿", "Vegetarian friendly"],
            ["💬", "Book 24/7 in any language"],
          ].map(([i, t]) => (
            <div key={t} className="flex flex-col items-center gap-1.5">
              <span className="text-2xl">{i}</span>
              <span className="text-sm font-medium text-ink-600">{t}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Signature dishes */}
      <section className="mx-auto max-w-6xl px-5 py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sun-600">Chef&apos;s picks</p>
            <h2 className="mt-2 text-4xl font-semibold md:text-6xl">Signature dishes</h2>
          </div>
          <Link href="/menu/" className="rounded-full bg-sea-900 px-6 py-3 font-semibold text-white transition hover:bg-sea-800">Full menu →</Link>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {signature.map((d, i) => <Reveal key={d.id} delay={i * 90} className="h-full"><DishCard dish={d} /></Reveal>)}
        </div>
      </section>

      {/* Photo window — page scrolls over a still photo */}
      <PhotoWindow src={photos.spread} alt="Thai dishes on the table" shade={0.1} />

      {/* Story — full-bleed photo background */}
      <section className="relative overflow-hidden text-white [clip-path:inset(0)]">
        <img src={photos.chef} alt="Cook stirring curry in a large pan" loading="lazy" className="fixed inset-0 h-[100lvh] w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-sea-950/90 via-sea-950/65 to-sea-950/20" />
        <div className="relative mx-auto flex min-h-[85vh] max-w-6xl items-center px-5 py-24">
          <div className="max-w-xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sun-300">Our story</p>
            <h2 className="mt-2 text-4xl font-semibold md:text-6xl">Family recipes, cooked by the sea.</h2>
            <p className="mt-5 text-lg text-white/85">
              Every morning we buy prawns and seabass at the market, pound our own curry pastes and pick herbs from the garden. In the evening, the sun drops into the sea right in front of your table.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-3">
              {[["2015", "since"], ["60", "tables"], ["4.8★", "sample rating"]].map(([n, l]) => (
                <div key={l} className="rounded-2xl bg-white/10 p-4 text-center ring-1 ring-white/20 backdrop-blur-md">
                  <p className="font-display text-3xl font-semibold">{n}</p>
                  <p className="text-xs uppercase tracking-wide text-white/70">{l}</p>
                </div>
              ))}
            </div>
            <Link href="/about/" className="mt-8 inline-block rounded-full bg-white/15 px-6 py-3 font-semibold backdrop-blur-md transition hover:bg-white/25">Read our story →</Link>
          </div>
        </div>
      </section>

      {/* AI assistant */}
      <section className="mx-auto max-w-6xl px-5 py-24">
        <div className="grid items-center gap-12 overflow-hidden rounded-[2rem] bg-sea-900 p-8 text-white md:grid-cols-2 md:p-14">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sun-300">Book your way</p>
            <h2 className="mt-2 text-4xl font-semibold md:text-5xl">Ask anything. Any time. Any language.</h2>
            <p className="mt-5 text-lg text-white/75">Menu questions, allergies, sea-view tables or a booking for tonight — our AI assistant answers instantly and confirms your table in seconds.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button data-open-chat="" className="rounded-full bg-sun-500 px-7 py-4 font-semibold transition hover:bg-sun-600">💬 Try it now</button>
              <span className="rounded-full bg-white/10 px-4 py-4 text-sm">✈️ Telegram &amp; 🟢 LINE — coming soon</span>
            </div>
          </div>
          <div className="space-y-3 rounded-3xl bg-white p-5 text-[15px] text-ink-900 shadow-2xl">
            <p className="ml-auto w-fit max-w-[80%] rounded-2xl rounded-br-sm bg-sun-500 px-4 py-2.5 text-white">Table for 4 on Friday at 7:30pm?</p>
            <p className="w-fit max-w-[85%] rounded-2xl rounded-bl-sm bg-sand-100 px-4 py-2.5">Of course! Friday 19:30 for 4 people. May I have your name and phone number?</p>
            <p className="ml-auto w-fit max-w-[80%] rounded-2xl rounded-br-sm bg-sun-500 px-4 py-2.5 text-white">มีเมนูมังสวิรัติไหมครับ</p>
            <p className="w-fit max-w-[85%] rounded-2xl rounded-bl-sm bg-sand-100 px-4 py-2.5">มีครับ — Vegetable Spring Rolls และ Tofu Pad Krapow 🌿</p>
          </div>
        </div>
      </section>

      {/* Reservation window — still photo, page scrolls over it */}
      <PhotoWindow src={photos.oceanTable} alt="Table by the sea" className="h-[60vh] md:h-[75vh]" shade={0.35}>
        <div>
          <h2 className="font-display text-4xl font-semibold md:text-6xl">Your table by the sea</h2>
          <p className="mx-auto mt-3 max-w-md text-white/85">Book in seconds with our AI assistant, any time of day.</p>
          <a href="/book/" data-open-chat="I would like to book a table" className="mt-7 inline-block rounded-full bg-sun-500 px-7 py-3.5 font-semibold text-white shadow-lg transition hover:bg-sun-600">Find a table</a>
        </div>
      </PhotoWindow>

      {/* Visit */}
      <section className="mx-auto max-w-6xl px-5 py-24">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sun-600">Visit us</p>
            <h2 className="mt-2 text-4xl font-semibold md:text-5xl">Come watch the sunset with us.</h2>
            <p className="mt-4 text-ink-600">📍 {restaurant.address}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="/book/" data-open-chat="I would like to book a table" className="rounded-full bg-sun-500 px-7 py-4 font-semibold text-white transition hover:bg-sun-600">Book a table</a>
              <a href={restaurant.phoneHref} className="rounded-full px-7 py-4 font-semibold text-sea-900 ring-1 ring-sea-900 transition hover:bg-sea-900 hover:text-white">📞 {restaurant.phone}</a>
            </div>
          </div>
          <ul className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-sand-200">
            {[1, 2, 3, 4, 5, 6, 0].map((d) => {
              const h = restaurant.hours.find((x) => x.dow === d)!;
              return (
                <li key={d} className="flex justify-between border-b border-sand-100 py-3 last:border-0">
                  <span className="text-ink-600">{h.day}</span>
                  <span className={h.open ? "font-medium" : "font-medium text-sun-600"}>{h.open ? `${h.open} – ${h.close}` : "Closed"}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}
