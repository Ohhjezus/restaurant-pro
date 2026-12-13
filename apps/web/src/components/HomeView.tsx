/* eslint-disable @next/next/no-img-element */
// Home page body, shared by "/" (Sunset Kitchen demo) and "/pink-salmon/" (client preview).
import Link from "next/link";
import { PhotoWindow } from "@/components/PhotoWindow";
import { VisitBlock } from "@/components/VisitBlock";
import { ChannelButtons } from "@/components/ChannelButtons";
import { SiteHeader } from "@/components/SiteHeader";
import { DishCard } from "@/components/DishCard";
import { dishes, photos } from "@/data/restaurant";
import { T } from "@/i18n";
import { OpenToday } from "@/components/OpenToday";
import { SpacesRow } from "@/components/SpacesRow";
import { PINK_SALMON, SUNSET } from "@/data/brands";
import { psDishes } from "@/data/pinkMenu";

// Pink Salmon: the chef's recommendations from their menu, photos first.
const psSignature = psDishes.filter((d) => d.tags.includes("signature") && d.photo).slice(0, 8);

// Signature dishes first, then a few more favourites, for the side-scrolling row.
const picks = ["green-curry", "massaman", "salmon", "satay"];
const signature = [
  ...dishes.filter((d) => d.tags.includes("signature")),
  ...picks.map((id) => dishes.find((d) => d.id === id)).filter((d): d is (typeof dishes)[number] => !!d && !d.tags.includes("signature")),
].slice(0, 8);

type Props = { variant?: "pink-salmon" };

export function HomeView({ variant }: Props) {
  const pink = variant === "pink-salmon";
  const brand = pink ? PINK_SALMON : SUNSET;
  return (
    <>
      <SiteHeader announce />
      {/* Hero — full-bleed photo, pinned while the page scrolls over it */}
      <section className="relative h-[100lvh] min-h-[560px] overflow-hidden text-white [clip-path:inset(0)]">
        <img src={pink ? "/photos/pink-salmon-hero.jpg" : photos.hero} {...(pink ? { srcSet: "/photos/pink-salmon-hero-800.jpg 800w, /photos/pink-salmon-hero.jpg 1440w", sizes: "100vw", fetchPriority: "high" as const } : {})} alt={pink ? "Pool deck, palm trees and string lights at sunset" : "Tables on a wooden deck overlooking the sea"} className="fixed inset-0 h-[100lvh] w-full object-cover" />
        <div className={`absolute inset-0 bg-gradient-to-b ${pink ? "from-[#142c32]/60 via-[#142c32]/20 to-[#142c32]/75" : "from-sea-950/70 via-sea-950/40 to-sea-950/85"}`} />
        <div className="relative mx-auto flex h-[100svh] min-h-[560px] max-w-6xl flex-col items-center justify-center px-5 pb-10 pt-28 text-center">
          {pink ? (
            <>
              <h1>
                <img src="/photos/pink-salmon-logo-light.webp" alt="Pink Salmon Beachhouse" width={640} height={631} className="mx-auto w-[min(64vw,380px)] drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)] lg:w-[440px] 2xl:w-[500px]" />
              </h1>
              <div aria-hidden className="mt-6 h-px w-16 bg-gold/80" />
              <p className="font-display mt-5 text-balance text-4xl font-semibold leading-tight [text-shadow:0_2px_20px_rgb(0_0_0/0.35)] md:text-6xl"><T>Where the sea meets the table.</T></p>
              <p className="mt-3 text-balance text-xs font-semibold uppercase tracking-[0.2em] text-white/85 md:text-sm md:tracking-[0.3em]"><T>Beachfront dining · Jomtien Beach, Pattaya</T></p>
            </>
          ) : (
            <>
              <p className="mb-7 inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-sm backdrop-blur-md">
                <OpenToday />
              </p>
              <h1 className="font-display text-[13vw] font-semibold uppercase leading-[0.95] tracking-[0.16em] [text-indent:0.16em] sm:text-7xl md:text-8xl md:tracking-[0.24em] md:[text-indent:0.24em] lg:text-9xl">
                Sunset<br className="sm:hidden" /> <span className="text-sun-300">Kitchen</span>
              </h1>
              <p className="font-display mt-6 text-2xl italic text-white/90 md:text-3xl">
                <T>Thai food at</T> <T>golden hour.</T>
              </p>
              <p className="mt-4 max-w-md text-white/75 md:text-lg">
                <T>Fresh seafood, family recipes and the best sunset on Jomtien Beach. Book in seconds — our assistant answers 24/7, in your language.</T>
              </p>
            </>
          )}
          {pink ? (
            <div className="mt-9 flex w-full max-w-sm flex-col gap-3 sm:w-auto sm:max-w-none sm:flex-row">
              <Link href={brand.bookHref} className="rounded-full bg-sun-500 px-8 py-4 text-center text-base font-semibold text-on-cta shadow-lg shadow-black/20 transition hover:bg-sun-600"><T>Reserve a table</T></Link>
              <Link href={brand.menuHref} className="rounded-full px-8 py-4 text-center text-base font-semibold text-white ring-1 ring-white/60 backdrop-blur-sm transition hover:bg-white/10"><T>Explore the menu</T></Link>
            </div>
          ) : (
            <div className="mt-9 flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
              <a href={brand.bookHref} data-open-chat="I would like to book a table" className="rounded-full bg-sun-500 px-8 py-4 text-lg font-semibold shadow-lg shadow-sun-600/30 transition hover:bg-sun-600 text-on-cta"><T>Book a table</T></a>
              <Link href={brand.menuHref} className="group py-2.5 text-lg font-semibold text-white/90 transition hover:text-white"><T>View menu</T> <span className="inline-block transition group-hover:translate-x-1">→</span></Link>
            </div>
          )}
        </div>
        {pink && (
          <p className="absolute bottom-5 left-5 right-24 text-left text-xs text-white/75 sm:inset-x-0 sm:px-5 sm:text-center"><T>Website preview · opening hours and contact details awaiting confirmation</T></p>
        )}
      </section>

      {/* What we're about — one quiet line */}
      <section className={pink ? "bg-sea-950" : "border-b border-sand-200 bg-card"}>
        <ul className={`mx-auto grid max-w-6xl grid-cols-2 gap-x-4 gap-y-3 px-5 py-6 text-center text-xs font-semibold uppercase tracking-[0.16em] ${pink ? "text-white/80" : "text-ink-600"} md:flex md:items-center md:justify-center md:gap-x-10 md:text-xs`}>
          {brand.strip.map((t, i) => (
            <li key={t} className="flex items-center justify-center gap-10">
              {i > 0 && <span aria-hidden className={`hidden h-1 w-1 rounded-full md:block ${pink ? "bg-gold" : "bg-sun-500"}`} />}
              <T>{t}</T>
            </li>
          ))}
        </ul>
      </section>

      {/* Signature dishes — side-scrolling row */}
      <section className="pb-8 pt-10 md:pb-12 md:pt-16">
        <div className="mx-auto max-w-6xl px-5">
        <p className="eyebrow">{pink ? <>01 / <T>Signature</T></> : <T>{"Chef's picks"}</T>}</p>
        {/* Heading and Full menu button side by side, on phones too */}
        <div className="mt-2 flex items-center justify-between gap-4">
          <h2 className="text-[1.9rem] font-semibold leading-tight sm:text-4xl md:text-6xl"><T>Signature dishes</T></h2>
          <Link href={brand.menuHref} className="shrink-0 whitespace-nowrap rounded-full bg-sea-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-sea-800 md:px-6 md:py-3 md:text-base"><T>Full menu →</T></Link>
        </div>
        {pink && <p className="mt-3 max-w-lg text-ink-600"><T>{"Chef's recommendations from Pink Salmon's menu."}</T> <span className="text-sm"><T>Prices in THB · +10% service charge.</T></span></p>}
        </div>
        <div className="mt-6 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-5 px-5 pb-4 [scrollbar-width:none] md:scroll-px-[max(1.25rem,calc((100vw-72rem)/2+1.25rem))] md:px-[max(1.25rem,calc((100vw-72rem)/2+1.25rem))] [&::-webkit-scrollbar]:hidden">
          {(pink ? psSignature : signature).map((d) => (
            <div key={d.id} className="w-[78vw] max-w-[320px] shrink-0 snap-start sm:w-[300px]"><DishCard dish={d} /></div>
          ))}
          <Link href={brand.menuHref} className="flex w-[50vw] max-w-[220px] shrink-0 snap-start items-center justify-center rounded-3xl border border-sea-900/15 text-lg font-semibold text-sea-900 transition hover:bg-sea-900/5 dark:border-white/15 dark:text-white"><T>Full menu →</T></Link>
        </div>
      </section>

      {/* Spaces (Pink Salmon) — right under the signature dishes */}
      {pink && <SpacesRow />}

      {/* Story — full-bleed photo background */}
      <section className="relative overflow-hidden text-white [clip-path:inset(0)]">
        <img src={pink ? "/photos/pink-salmon-food.jpg" : photos.chef} alt={pink ? "Thai dishes and drinks on a wooden table" : "Cook stir-frying in a flaming wok"} loading="lazy" className="fixed inset-0 h-[100lvh] w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-sea-950/50 via-sea-950/20 to-transparent" />
        <div className="relative mx-auto flex min-h-[85vh] max-w-6xl items-center px-5 py-16">
          <div className="glass max-w-xl rounded-[2rem] p-7 md:p-10">
            {pink ? (
              <>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sun-300"><T>On the beach</T></p>
                <h2 className="mt-2 text-4xl font-semibold md:text-6xl"><T>Long lunches, golden sunsets.</T></h2>
                <p className="mt-5 text-lg text-white/85">
                  <T>Toes in the sand, a cold drink in hand and plates made for sharing. Stay from lunch on the beach to dinner under the string lights, as the sun sets over Jomtien.</T>
                </p>
                <Link href={brand.menuHref} className="mt-8 inline-block rounded-full bg-white/15 px-6 py-3 font-semibold ring-1 ring-white/25 backdrop-blur-md transition hover:bg-white/25"><T>View the menu →</T></Link>
              </>
            ) : (
              <>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sun-300"><T>Our story</T></p>
                <h2 className="mt-2 text-4xl font-semibold md:text-6xl"><T>Family recipes, cooked by the sea.</T></h2>
                <p className="mt-5 text-lg text-white/85">
                  <T>Every morning we buy prawns and seabass at the market, pound our own curry pastes and pick herbs from the garden. In the evening, the sun drops into the sea right in front of your table.</T>
                </p>
                <Link href="/about/" className="mt-8 inline-block rounded-full bg-white/15 px-6 py-3 font-semibold backdrop-blur-md transition hover:bg-white/25"><T>Read our story →</T></Link>
              </>
            )}
          </div>
        </div>
      </section>

{pink ? (
<>
      {/* Events — editorial layout over the deep-ocean band */}
      <section id="events" className="scroll-mt-16 relative overflow-hidden bg-sea-950 px-5 py-14 text-white md:py-20">
        <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 h-[28rem] w-[28rem] rounded-full bg-sun-500/15 blur-3xl" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[1fr_1.05fr]">
          <div className="order-2 md:order-1">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold">03 / <T>Celebrate</T></p>
            <h2 className="mt-2 text-4xl font-semibold md:text-6xl"><T>Make it a sunset to remember.</T></h2>
            <p className="mt-5 max-w-lg text-lg text-white/80"><T>{"Live DJ sets as the sun goes down, birthdays, company dinners and beach parties. Tell us your date and group size and we'll plan it with you."}</T></p>
            <ul className="mt-8 grid grid-cols-2 gap-3">
              {[
                ["Birthdays", "Cake, candles and the sea"],
                ["Sunset parties", "Golden hour on the sand"],
                ["Company dinners", "Long tables for the team"],
                ["Live DJ sets", "Music on the deck"],
              ].map(([title, line]) => (
                <li key={title} className="rounded-2xl bg-white/[0.06] p-4 ring-1 ring-white/10">
                  <p className="font-display text-xl font-semibold text-white"><T>{title}</T></p>
                  <p className="mt-0.5 text-sm text-white/65"><T>{line}</T></p>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={`${brand.bookHref}?type=event`} className="rounded-full bg-sun-500 px-7 py-4 text-center font-semibold text-on-cta transition hover:bg-sun-600"><T>Send an event enquiry</T></a>
              <button data-open-chat="I'd like to plan a private event or party" className="rounded-full px-7 py-4 font-semibold ring-1 ring-white/40 transition hover:bg-white/10"><T>Ask the concierge</T></button>
            </div>
          </div>
          <figure className="relative order-1 md:order-2">
            <img src="/photos/pink-salmon-dj.jpg" srcSet="/photos/pink-salmon-dj-800.jpg 800w, /photos/pink-salmon-dj.jpg 1400w" sizes="(min-width: 768px) 50vw, 100vw" alt="DJ playing a set on the deck" loading="lazy" decoding="async" className="aspect-[4/5] w-full rounded-[2rem] object-cover shadow-2xl" />
            <img src="/photos/ps-lounge.jpg" alt="Sofas on the sand under string lights at dusk" loading="lazy" className="absolute -bottom-10 -left-10 hidden aspect-[4/3] w-[40%] rounded-3xl object-cover shadow-2xl ring-4 ring-sea-950 md:block" />
          </figure>
        </div>
      </section>

</>
) : (
<>
      {/* AI assistant */}
      <section className="mx-auto max-w-6xl px-5 py-12 md:py-20">
        <div className="grid items-center gap-12 overflow-hidden rounded-[2rem] bg-sea-900 p-8 text-white md:grid-cols-2 md:p-14 dark:bg-[#12404c]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sun-300"><T>Book your way</T></p>
            <h2 className="mt-2 text-4xl font-semibold md:text-5xl"><T>Ask anything. Any time. Any language.</T></h2>
            <p className="mt-5 text-lg text-white/75"><T>Menu questions, allergies, sea-view tables or a booking for tonight — our AI assistant answers instantly and confirms your table in seconds.</T></p>
            <button data-open-chat="" className="mt-8 rounded-full bg-sun-500 px-7 py-4 font-semibold transition hover:bg-sun-600 text-on-cta"><T>Try it now</T></button>
            <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-white/60"><T>Also on</T> <ChannelButtons size="sm" variant="text" /></p>
          </div>
          <div className="space-y-3 rounded-3xl bg-card p-5 text-[15px] text-ink-900 shadow-2xl">
            <p className="ml-auto w-fit max-w-[80%] rounded-2xl rounded-br-sm bg-sun-500 px-4 py-2.5 text-on-cta"><T>Table for 4 on Friday at 7:30pm?</T></p>
            <p className="w-fit max-w-[85%] rounded-2xl rounded-bl-sm bg-sand-100 px-4 py-2.5"><T>Of course! Friday 19:30 for 4 people. May I have your name and phone number?</T></p>
            <p className="ml-auto w-fit max-w-[80%] rounded-2xl rounded-br-sm bg-sun-500 px-4 py-2.5 text-on-cta">มีเมนูมังสวิรัติไหมครับ</p>
            <p className="w-fit max-w-[85%] rounded-2xl rounded-bl-sm bg-sand-100 px-4 py-2.5">มีครับ — Vegetable Spring Rolls และ Tofu Pad Krapow 🌿</p>
          </div>
        </div>
      </section>

</>
)}
      {/* Reservation window — still photo, page scrolls over it */}
      <PhotoWindow src={pink ? "/photos/ps-lounge.jpg" : photos.seaTable} alt={pink ? "Sofas on the sand under string lights at dusk" : "Table by the sea"} className="h-[60vh] md:h-[75vh]" shade={pink ? 0.45 : 0.35}>
        <div>
          <h2 className="font-display text-4xl font-semibold md:text-6xl">{pink ? <T>Your table on the sand</T> : <T>Your table by the sea</T>}</h2>
          <p className="mx-auto mt-3 max-w-md text-white/85">{pink ? <T>Send a table request any time of day — the team will confirm.</T> : <T>Book in seconds with our AI assistant, any time of day.</T>}</p>
          <a href={brand.bookHref} data-open-chat="I would like to book a table" className="mt-7 inline-block rounded-full bg-sun-500 px-7 py-3.5 font-semibold text-on-cta shadow-lg transition hover:bg-sun-600"><T>Find a table</T></a>
        </div>
      </PhotoWindow>

      {/* Visit — address · hours · contact */}
      <VisitBlock id="visit" brand={brand} />
    </>
  );
}
