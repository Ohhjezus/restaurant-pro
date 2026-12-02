/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { PhotoWindow } from "@/components/PhotoWindow";
import { VisitBlock } from "@/components/VisitBlock";
import { ChannelButtons } from "@/components/ChannelButtons";
import { SiteHeader } from "@/components/SiteHeader";
import { DishCard } from "@/components/DishCard";
import { dishes, photos, restaurant } from "@/data/restaurant";
import { T } from "@/i18n";
import { OpenToday } from "@/components/OpenToday";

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
            <OpenToday />
          </p>
          <h1 className="max-w-3xl text-5xl font-semibold leading-[1.02] md:text-8xl">
            <T>Thai food at</T> <span className="italic text-sun-300"><T>golden hour.</T></span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/85 md:text-xl">
            <T>Fresh seafood, family recipes and the best sunset on Jomtien Beach. Book in seconds — our assistant answers 24/7, in your language.</T>
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="/book/" data-open-chat="I would like to book a table" className="rounded-full bg-sun-500 px-8 py-4 text-lg font-semibold shadow-lg shadow-sun-600/40 transition hover:bg-sun-600"><T>🍽 Book a table</T></a>
            <Link href="/menu/" className="rounded-full bg-white/15 px-8 py-4 text-lg font-semibold backdrop-blur-md transition hover:bg-white/25"><T>View menu</T></Link>
            <a href={restaurant.phoneHref} className="rounded-full px-5 py-4 text-lg font-semibold text-white/90 hover:text-white"><T>📞 Call</T></a>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="border-b border-sand-200 bg-card">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-5 py-8 text-center md:grid-cols-4">
          {[
            ["🌅", "Sunset sea view"],
            ["🦐", "Morning-market seafood"],
            ["🌿", "Vegetarian friendly"],
            ["💬", "Book 24/7 in any language"],
          ].map(([i, t]) => (
            <div key={t} className="flex flex-col items-center gap-1.5">
              <span className="text-2xl">{i}</span>
              <span className="text-sm font-medium text-ink-600"><T>{t}</T></span>
            </div>
          ))}
        </div>
      </section>

      {/* Signature dishes */}
      <section className="mx-auto max-w-6xl px-5 py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sun-600"><T>{"Chef's picks"}</T></p>
            <h2 className="mt-2 text-4xl font-semibold md:text-6xl"><T>Signature dishes</T></h2>
          </div>
          <Link href="/menu/" className="rounded-full bg-sea-900 px-6 py-3 font-semibold text-white transition hover:bg-sea-800"><T>Full menu →</T></Link>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {signature.map((d) => <DishCard key={d.id} dish={d} />)}
        </div>
      </section>

      {/* Photo window — page scrolls over a still photo */}
      <PhotoWindow src={photos.spread} alt="Thai dishes on the table" shade={0.1} />

      {/* Story — full-bleed photo background */}
      <section className="relative overflow-hidden text-white [clip-path:inset(0)]">
        <img src={photos.chef} alt="Cook stir-frying in a flaming wok" loading="lazy" className="fixed inset-0 h-[100lvh] w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-sea-950/90 via-sea-950/65 to-sea-950/20" />
        <div className="relative mx-auto flex min-h-[85vh] max-w-6xl items-center px-5 py-24">
          <div className="max-w-xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sun-300"><T>Our story</T></p>
            <h2 className="mt-2 text-4xl font-semibold md:text-6xl"><T>Family recipes, cooked by the sea.</T></h2>
            <p className="mt-5 text-lg text-white/85">
              <T>Every morning we buy prawns and seabass at the market, pound our own curry pastes and pick herbs from the garden. In the evening, the sun drops into the sea right in front of your table.</T>
            </p>
            <div className="mt-8 grid grid-cols-3 gap-3">
              {[["2015", "since"], ["60", "tables"], ["4.8★", "sample rating"]].map(([n, l]) => (
                <div key={l} className="rounded-2xl bg-white/10 p-4 text-center ring-1 ring-white/20 backdrop-blur-md">
                  <p className="font-display text-3xl font-semibold">{n}</p>
                  <p className="text-xs uppercase tracking-wide text-white/70"><T>{l}</T></p>
                </div>
              ))}
            </div>
            <Link href="/about/" className="mt-8 inline-block rounded-full bg-white/15 px-6 py-3 font-semibold backdrop-blur-md transition hover:bg-white/25"><T>Read our story →</T></Link>
          </div>
        </div>
      </section>

      {/* AI assistant */}
      <section className="mx-auto max-w-6xl px-5 py-24">
        <div className="grid items-center gap-12 overflow-hidden rounded-[2rem] bg-sea-900 p-8 text-white md:grid-cols-2 md:p-14">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sun-300"><T>Book your way</T></p>
            <h2 className="mt-2 text-4xl font-semibold md:text-5xl"><T>Ask anything. Any time. Any language.</T></h2>
            <p className="mt-5 text-lg text-white/75"><T>Menu questions, allergies, sea-view tables or a booking for tonight — our AI assistant answers instantly and confirms your table in seconds.</T></p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button data-open-chat="" className="rounded-full bg-sun-500 px-7 py-4 font-semibold transition hover:bg-sun-600"><T>💬 Try it now</T></button>
            </div>
            <p className="mt-6 text-sm text-white/60"><T>Prefer your usual app? Chat with us on:</T></p>
            <ChannelButtons className="mt-3" />
          </div>
          <div className="space-y-3 rounded-3xl bg-card p-5 text-[15px] text-ink-900 shadow-2xl">
            <p className="ml-auto w-fit max-w-[80%] rounded-2xl rounded-br-sm bg-sun-500 px-4 py-2.5 text-white"><T>Table for 4 on Friday at 7:30pm?</T></p>
            <p className="w-fit max-w-[85%] rounded-2xl rounded-bl-sm bg-sand-100 px-4 py-2.5"><T>Of course! Friday 19:30 for 4 people. May I have your name and phone number?</T></p>
            <p className="ml-auto w-fit max-w-[80%] rounded-2xl rounded-br-sm bg-sun-500 px-4 py-2.5 text-white">มีเมนูมังสวิรัติไหมครับ</p>
            <p className="w-fit max-w-[85%] rounded-2xl rounded-bl-sm bg-sand-100 px-4 py-2.5">มีครับ — Vegetable Spring Rolls และ Tofu Pad Krapow 🌿</p>
          </div>
        </div>
      </section>

      {/* Reservation window — still photo, page scrolls over it */}
      <PhotoWindow src={photos.oceanTable} alt="Table by the sea" className="h-[60vh] md:h-[75vh]" shade={0.35}>
        <div>
          <h2 className="font-display text-4xl font-semibold md:text-6xl"><T>Your table by the sea</T></h2>
          <p className="mx-auto mt-3 max-w-md text-white/85"><T>Book in seconds with our AI assistant, any time of day.</T></p>
          <a href="/book/" data-open-chat="I would like to book a table" className="mt-7 inline-block rounded-full bg-sun-500 px-7 py-3.5 font-semibold text-white shadow-lg transition hover:bg-sun-600"><T>Find a table</T></a>
        </div>
      </PhotoWindow>

      {/* Visit — address · hours · contact */}
      <VisitBlock />
    </>
  );
}
