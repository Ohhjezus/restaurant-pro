/* eslint-disable @next/next/no-img-element */
// Pink Salmon home page, "bright & airy": sand and white surfaces, large daylight photos,
// Deep Ocean for text only, coral for the buttons. Facts shown are confirmed ones only.
import Link from "next/link";
import { PinkHeader } from "@/components/PinkHeader";
import { MapToggle } from "@/components/MapToggle";
import { MenuText, T } from "@/i18n";
import { PINK_SALMON as brand } from "@/data/brands";
import { psDishes, psDrinks } from "@/data/pinkMenu";
import { cleanPhoto } from "@/data/pinkPhotos";

// Chef's recommendations from their printed menu (all have photos).
const picks = psDishes.filter((d) => d.tags.includes("signature") && d.photo).slice(0, 8);

// The four seating areas. Each uses the restaurant's own photo of that space; every detail is visible in it.
const SPACES = [
  { img: "/photos/ps-sand", title: "On the sand", alt: "Bean bags and parasols on the beach", text: "Bean bags and low tables right on the beach, under woven parasols.", ask: "I'd like to request a table on the sand" },
  { img: "/photos/ps-deck", title: "Poolside deck", alt: "Sofas and tables beside a pool under shade sails", text: "Deep sofas beside a shallow pool, shaded by linen sails.", ask: "I'd like to request a table on the poolside deck" },
  { img: "/photos/ps-terrace", title: "Terrace", alt: "Covered terrace with tables and a sea view", text: "A breezy covered terrace looking out to the sea.", ask: "I'd like to request a table on the terrace" },
  { img: "/photos/ps-aircon", title: "Air-con room", alt: "Indoor dining room with a mural and wooden tables", text: "A cool indoor room with a hand-drawn mural for hot afternoons.", ask: "I'd like to request a table in the air-con room" },
];

const OCCASIONS = [
  ["Birthdays", "Cake, candles and the sea"],
  ["Sunset parties", "Golden hour on the sand"],
  ["Company dinners", "Long tables for the team"],
  ["Live DJ sets", "Music on the deck"],
];

const shadow = "shadow-[0_18px_44px_-22px_rgb(20_44_50/0.4)]";
const btnCoral = "active:scale-[0.98] inline-flex min-h-[52px] items-center justify-center rounded-full bg-sun-500 px-6 text-center font-semibold text-on-cta transition hover:bg-sun-600";
const btnLine = "active:scale-[0.98] inline-flex min-h-[52px] items-center justify-center rounded-full px-6 text-center font-semibold text-sea-950 ring-1 ring-sea-950/25 transition hover:bg-sea-950/[0.04] hover:ring-sea-950/50";

export function PinkHome() {
  const note = <T>Website preview · opening hours and contact details awaiting confirmation</T>;
  return (
    <>
      <PinkHeader quietTop />

      {/* Hero: the logo on warm sand beside a big, sunny beach photo */}
      <section className="bg-white lg:bg-sand-50">
        {/* Phones & tablets: the beach photo first, with a white card overlapping it */}
        <div className="lg:hidden">
          <div className="relative h-[62svh] min-h-[420px] overflow-hidden md:h-[58svh]">
            <img src="/photos/ps-sand.jpg" srcSet="/photos/ps-sand-800.jpg 800w, /photos/ps-sand.jpg 1400w" sizes="(min-width: 1024px) 58vw, 100vw" alt="Bean bags and woven parasols on the beach under a blue sky" fetchPriority="high" className="ps-settle absolute inset-0 h-full w-full object-cover object-[62%_50%]" />
            <div aria-hidden className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#142c32]/55 via-[#142c32]/20 to-transparent" />
          </div>
          <div className={`relative z-10 mx-4 -mt-24 max-w-lg rounded-[1.75rem] bg-white px-6 pb-6 pt-5 text-center ${shadow} sm:mx-auto`}>
            <h1><img src="/photos/pink-salmon-logo.webp" alt="Pink Salmon Beachhouse" width={640} height={631} className="mx-auto w-[104px]" /></h1>
            <p className="font-display mx-auto mt-3 max-w-[14ch] text-balance text-[2.15rem] font-medium leading-[1.05] text-sea-950"><T>Long lunches, golden sunsets.</T></p>
            <p className="mt-2 text-[15px] text-ink-600"><T>Beachfront dining on Jomtien Beach, Pattaya.</T></p>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <Link href={brand.bookHref} className={`${btnCoral} !min-h-12 !px-3 text-[15px]`}><T>Request a table</T></Link>
              <Link href={brand.menuHref} className={`${btnLine} !min-h-12 !px-3 text-[15px]`}><T>View menu</T></Link>
            </div>
            <p className="mx-auto mt-4 max-w-[30ch] text-[12px] leading-snug text-ink-600">{note}</p>
          </div>
        </div>
        <div className="mx-auto grid max-lg:hidden max-w-[88rem] gap-8 px-3 pb-4 pt-20 sm:px-5 lg:min-h-[100svh] lg:grid-cols-[5fr_7fr] lg:items-center lg:gap-14 lg:pb-5 lg:pt-20">
          <div className="px-2 text-center sm:px-0 lg:pl-8 lg:text-left xl:pl-14">
            <h1>
              <img src="/photos/pink-salmon-logo.webp" alt="Pink Salmon Beachhouse" width={640} height={631} fetchPriority="high" className="mx-auto w-[168px] sm:w-[200px] lg:mx-0 lg:w-[210px] xl:w-[230px]" />
            </h1>
            <p className="font-display mx-auto mt-6 max-w-[14ch] text-balance text-[2.75rem] font-medium leading-[1.02] text-sea-950 sm:text-6xl lg:mx-0 lg:mt-9 lg:max-w-none xl:text-[4.6rem]"><T>Long lunches, golden sunsets.</T></p>
            <p className="mx-auto mt-4 max-w-sm text-[17px] leading-relaxed text-ink-600 lg:mx-0 lg:mt-6 lg:text-lg"><T>Beachfront dining on Jomtien Beach, Pattaya.</T></p>
            <div className="mx-auto mt-7 grid max-w-sm grid-cols-2 gap-3 lg:mx-0 lg:mt-9 lg:flex lg:max-w-none">
              <Link href={brand.bookHref} className={btnCoral}><T>Request a table</T></Link>
              <Link href={brand.menuHref} className={btnLine}><T>View menu</T></Link>
            </div>
            <p className="mt-8 hidden max-w-sm text-[13px] leading-snug text-ink-600 lg:block"><T>Website preview · opening hours and contact details awaiting confirmation</T></p>
          </div>
          <figure className="relative">
            <div className="overflow-hidden rounded-[1.75rem] lg:rounded-[2.25rem]">
              <img
                src="/photos/ps-sand.jpg" srcSet="/photos/ps-sand-800.jpg 800w, /photos/ps-sand.jpg 1400w" sizes="(min-width: 1024px) 58vw, 100vw"
                alt="Bean bags and woven parasols on the beach under a blue sky" fetchPriority="high"
                className="ps-settle aspect-[4/5] w-full object-cover object-[58%_50%] sm:aspect-[16/10] lg:aspect-auto lg:h-[calc(100svh-7rem)] lg:min-h-[560px]"
              />
            </div>
          </figure>
        </div>
      </section>

      {/* From the kitchen: dish photos sit straight on white, like the printed menu */}
      <section className="bg-sand-50 lg:bg-white lg:py-24">
        {/* Phones & tablets: a side-scrolling row of dishes */}
        <div className="pb-14 pt-16 lg:hidden">
          <div className="flex items-end justify-between gap-4 px-5">
            <h2 className="text-[2.25rem] font-medium leading-[1.05] text-sea-950"><T>From the kitchen</T></h2>
            <Link href={brand.menuHref} className="inline-flex min-h-11 shrink-0 items-center text-[15px] font-semibold text-accent-text underline decoration-accent-text/40 underline-offset-[6px]"><T>See all</T></Link>
          </div>
          <p className="mt-2 max-w-md px-5 text-[15px] text-ink-600"><T>{"Chef's recommendations from Pink Salmon's menu."}</T> <T>Prices in THB · +10% service charge.</T></p>
          <ul className="mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-5 px-5 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {picks.map((d) => (
              <li key={d.id} className="w-[58vw] max-w-[250px] shrink-0 snap-start">
                <a href={`${brand.menuHref}?dish=${d.id}`} className="block h-full rounded-[1.25rem] bg-white p-2.5 ring-1 ring-sand-200 transition active:scale-[0.98]">
                  <img src={cleanPhoto(d.photo)} alt={d.name} loading="lazy" className="aspect-[4/3] w-full rounded-xl object-cover" />
                  <h3 className="mt-2 line-clamp-2 min-h-[2.5em] px-1 text-[1.15rem] font-semibold leading-[1.25] text-sea-950"><MenuText id={d.id} field="name">{d.name}</MenuText></h3>
                  <p className="mt-1 px-1 text-[15px] font-medium tabular-nums text-accent-text">฿{d.price}</p>
                </a>
              </li>
            ))}
            <li className="w-[46vw] max-w-[200px] shrink-0 snap-start">
              <Link href={brand.menuHref} className="flex h-full flex-col justify-end rounded-[1.25rem] bg-sea-950 p-5 text-white">
                <span className="font-display text-[1.6rem] font-medium leading-tight"><T>Browse the full menu</T></span>
                <span className="mt-2 text-sm text-white/80"><T vars={{ dishes: psDishes.length, drinks: psDrinks.length }}>{"{dishes} dishes, {drinks} drinks"}</T></span>
              </Link>
            </li>
          </ul>
        </div>
        <div className="mx-auto max-w-6xl px-5 max-lg:hidden">
          <div className="md:flex md:items-end md:justify-between md:gap-10">
            <div>
              <h2 className="text-balance text-[2.5rem] font-medium leading-tight text-sea-950 md:text-6xl"><T>From the kitchen</T></h2>
              <p className="mt-3 max-w-md text-ink-600"><T>{"Chef's recommendations from Pink Salmon's menu."}</T> <T>Prices in THB · +10% service charge.</T></p>
            </div>
            <Link href={brand.menuHref} className={`${btnLine} mt-6 hidden md:inline-flex`}><T>Browse the full menu</T></Link>
          </div>
          <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-9 md:mt-14 md:grid-cols-4 md:gap-x-8 md:gap-y-14">
            {picks.map((d, i) => (
              <li key={d.id} className={i >= 6 ? "max-md:hidden" : ""}>
                <a href={`${brand.menuHref}?dish=${d.id}`} className="group block">
                  <div className="overflow-hidden rounded-2xl bg-white">
                    <img src={cleanPhoto(d.photo)} alt={d.name} loading="lazy" className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-[1.04]" />
                  </div>
                  <h3 className="mt-3 text-[1.2rem] font-semibold leading-[1.2] text-sea-950 md:text-2xl"><MenuText id={d.id} field="name">{d.name}</MenuText></h3>
                  <p className="mt-1 text-[15px] font-medium tabular-nums text-accent-text">฿{d.price}</p>
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-12 text-center md:hidden">
            <Link href={brand.menuHref} className={`${btnLine} w-full max-w-sm`}><T>Browse the full menu</T></Link>
          </div>
          <p className="mt-4 text-center text-sm text-ink-600 md:mt-12"><T vars={{ dishes: psDishes.length, drinks: psDrinks.length }}>{"{dishes} dishes and {drinks} drinks, from the restaurant's printed menu."}</T></p>
        </div>
      </section>

      {/* Spaces: four big photos, one per seating area */}
      <section id="spaces" className="scroll-mt-14 bg-white lg:scroll-mt-16 lg:bg-sand-50 lg:py-24">
        {/* Phones & tablets: swipeable photo cards with overlapping captions */}
        <div className="pb-10 pt-14 lg:hidden">
          <h2 className="max-w-md text-balance px-5 text-[2.25rem] font-medium leading-[1.05] text-sea-950"><T>Pick your spot by the sea</T></h2>
          <p className="mt-2 max-w-md px-5 text-[15px] text-ink-600"><T>Four ways to spend the day — from bare feet in the sand to a cool room on a hot afternoon.</T></p>
          <ul className="mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {SPACES.map((s) => (
              <li key={s.title} className="w-[80vw] max-w-[340px] shrink-0 snap-start">
                <img src={`${s.img}.jpg`} srcSet={`${s.img}-800.jpg 800w, ${s.img}.jpg 1400w`} sizes="80vw" alt={s.alt} loading="lazy" decoding="async" className="aspect-[4/5] w-full rounded-[1.5rem] object-cover" />
                <div className="relative mx-3 -mt-24 rounded-[1.25rem] bg-white p-4 shadow-[0_18px_44px_-22px_rgb(20_44_50/0.4)]">
                  <h3 className="text-[1.6rem] font-semibold leading-tight text-sea-950"><T>{s.title}</T></h3>
                  <p className="mt-1 line-clamp-2 text-[15px] leading-snug text-ink-600"><T>{s.text}</T></p>
                  <button data-open-chat={s.ask} className="mt-1 inline-flex min-h-11 items-center text-[15px] font-semibold text-accent-text underline decoration-accent-text/40 underline-offset-[6px]"><T>Request this spot</T></button>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="mx-auto max-w-6xl px-5 max-lg:hidden">
          <h2 className="max-w-xl text-balance text-[2.5rem] font-medium leading-tight text-sea-950 md:text-6xl"><T>Pick your spot by the sea</T></h2>
          <p className="mt-3 max-w-lg text-ink-600 md:text-lg"><T>Four ways to spend the day — from bare feet in the sand to a cool room on a hot afternoon.</T></p>
          <ul className="mt-10 grid gap-12 md:mt-14 md:grid-cols-2 md:gap-x-8 md:gap-y-16">
            {SPACES.map((s) => (
              <li key={s.title}>
                <img src={`${s.img}.jpg`} srcSet={`${s.img}-800.jpg 800w, ${s.img}.jpg 1400w`} sizes="(min-width: 768px) 50vw, 100vw" alt={s.alt} loading="lazy" decoding="async" className="aspect-[3/2] w-full rounded-[1.5rem] object-cover" />
                <div className="mt-5 sm:flex sm:items-start sm:justify-between sm:gap-6">
                  <div>
                    <h3 className="text-3xl font-semibold text-sea-950"><T>{s.title}</T></h3>
                    <p className="mt-1.5 max-w-sm text-ink-600"><T>{s.text}</T></p>
                  </div>
                  <button data-open-chat={s.ask} className="mt-3 inline-flex min-h-11 shrink-0 items-center text-[15px] font-semibold text-accent-text underline decoration-accent-text/40 underline-offset-[6px] transition hover:decoration-accent-text sm:mt-1">
                    <T>Request this spot</T>
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Golden hour: events and parties */}
      <section id="events" className="scroll-mt-14 bg-white lg:scroll-mt-16 lg:py-24">
        {/* Phones & tablets: a full-bleed sunset photo band, then the occasions on a coral wash */}
        <div className="lg:hidden">
          <div className="relative h-[74svh] min-h-[500px] overflow-hidden">
            <img src="/photos/pink-salmon-hero.jpg" srcSet="/photos/pink-salmon-hero-800.jpg 800w, /photos/pink-salmon-hero.jpg 1440w" sizes="100vw" alt="Pool deck, palm trees and string lights at sunset" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#142c32]/90 via-[#142c32]/30 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 mx-auto max-w-xl px-6 pb-8 text-white">
              <h2 className="text-balance text-[2.4rem] font-medium leading-[1.05] text-white"><T>Make it a sunset to remember.</T></h2>
              <p className="mt-3 text-[15px] leading-relaxed text-white/90"><T>{"Live DJ sets as the sun goes down, birthdays, company dinners and beach parties. Tell us your date and group size and we'll plan it with you."}</T></p>
            </div>
          </div>
          <div className="bg-[#fbeee9] px-5 pb-14 pt-8">
            <div className="mx-auto max-w-xl">
              <ul className="grid grid-cols-2 gap-3">
                {OCCASIONS.map(([title, line]) => (
                  <li key={title} className="rounded-2xl bg-white p-4">
                    <p className="font-display text-[1.3rem] font-semibold leading-tight text-sea-950"><T>{title}</T></p>
                    <p className="mt-1 text-sm leading-snug text-ink-600"><T>{line}</T></p>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Link href={`${brand.bookHref}?type=event`} className={`${btnCoral} sm:flex-1`}><T>Send an event enquiry</T></Link>
                <button data-open-chat="I'd like to plan a private event or party" className={`${btnLine} bg-white sm:flex-1`}><T>Ask the concierge</T></button>
              </div>
            </div>
          </div>
        </div>
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 max-lg:hidden md:grid-cols-2 md:gap-16">
          <figure className="relative md:pb-16">
            <img src="/photos/pink-salmon-hero.jpg" srcSet="/photos/pink-salmon-hero-800.jpg 800w, /photos/pink-salmon-hero.jpg 1440w" sizes="(min-width: 768px) 50vw, 100vw" alt="Pool deck, palm trees and string lights at sunset" loading="lazy" decoding="async" className="aspect-[4/3] w-full rounded-[1.5rem] object-cover md:aspect-[4/5]" />
            <img src="/photos/pink-salmon-dj-800.jpg" alt="DJ playing a set on the deck" loading="lazy" decoding="async" className="absolute -bottom-0 -right-6 hidden aspect-[4/5] w-[44%] rounded-[1.25rem] object-cover ring-[10px] ring-white md:block lg:-right-10" />
          </figure>
          <div>
            <h2 className="text-balance text-[2.5rem] font-medium leading-tight text-sea-950 md:text-6xl"><T>Make it a sunset to remember.</T></h2>
            <p className="mt-4 max-w-lg text-[17px] leading-relaxed text-ink-600"><T>{"Live DJ sets as the sun goes down, birthdays, company dinners and beach parties. Tell us your date and group size and we'll plan it with you."}</T></p>
            <ul className="mt-8 grid grid-cols-2 border-t border-sand-200">
              {OCCASIONS.map(([title, line], i) => (
                <li key={title} className={`border-b border-sand-200 py-4 ${i % 2 ? "pl-4" : "pr-4"}`}>
                  <p className="font-display text-[1.35rem] font-semibold leading-tight text-sea-950"><T>{title}</T></p>
                  <p className="mt-1 text-sm text-ink-600"><T>{line}</T></p>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href={`${brand.bookHref}?type=event`} className={btnCoral}><T>Send an event enquiry</T></Link>
              <button data-open-chat="I'd like to plan a private event or party" className={btnLine}><T>Ask the concierge</T></button>
            </div>
          </div>
        </div>
      </section>

      {/* Visit: where to find us; unconfirmed details say so */}
      <section id="visit" className="scroll-mt-14 bg-sand-50 pb-14 lg:scroll-mt-16 lg:py-24">
        <div className="mx-auto grid max-w-6xl items-center lg:gap-16 lg:px-5 lg:grid-cols-[1fr_1.1fr]">
          <div className="max-lg:relative max-lg:z-10 max-lg:mx-4 max-lg:-mt-20 max-lg:rounded-[1.75rem] max-lg:bg-white max-lg:p-6 max-lg:shadow-[0_18px_44px_-22px_rgb(20_44_50/0.4)] sm:max-lg:mx-auto sm:max-lg:w-full sm:max-lg:max-w-xl">
            <h2 className="text-balance max-lg:!text-[2.1rem] text-[2.5rem] font-medium leading-tight text-sea-950 md:text-6xl"><T>Find us on Jomtien Beach</T></h2>
            <dl className="mt-6 lg:mt-8 divide-y divide-sand-200 border-y border-sand-200">
              {[
                ["Address", `${brand.name}, ${brand.address}`],
                ["Hours", "Awaiting confirmation"],
                ["Phone & email", "Awaiting confirmation"],
              ].map(([k, v]) => (
                <div key={k} className="grid grid-cols-[6.75rem_1fr] gap-3 py-4 sm:grid-cols-[9rem_1fr] sm:gap-4">
                  <dt className="text-sm font-medium text-ink-600"><T>{k}</T></dt>
                  <dd className="text-sea-950">{k === "Address" ? v : <T>{v}</T>}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-6 lg:mt-8 flex flex-col gap-3 sm:flex-row">
              <MapToggle query={brand.mapQuery} tone="light" />
              <button data-open-chat="" className={btnLine}><T>Message us here</T></button>
            </div>
          </div>
          <img src="/photos/ps-lounge.jpg" srcSet="/photos/ps-lounge-800.jpg 800w, /photos/ps-lounge.jpg 1400w" sizes="(min-width: 768px) 50vw, 100vw" alt="Sofas on the sand under string lights at dusk" loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover max-lg:order-first max-lg:aspect-[5/4] md:max-lg:aspect-[16/9] lg:rounded-[1.5rem]" />
          <div id="visit-map" className="max-lg:mx-4 max-lg:mt-5 lg:col-span-2" />
        </div>
      </section>
    </>
  );
}
