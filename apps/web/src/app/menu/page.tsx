/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { MenuBrowser } from "@/components/MenuBrowser";
import { PhotoWindow } from "@/components/PhotoWindow";
import { photos } from "@/data/restaurant";
import { T } from "@/i18n";

export const metadata: Metadata = { title: "Menu" };

export default function MenuPage() {
  return (
    <div className="bg-sea-950 text-white">
      <SiteHeader />

      {/* Small title, two overlapping photos (Girl & the Goat style) */}
      <section className="mx-auto max-w-3xl px-5 pb-6 pt-28 md:pt-36">
        <h1 data-bar-title="Menu" className="font-display text-center text-5xl font-semibold lowercase tracking-[0.12em] text-sun-300 md:text-6xl"><T>Menu</T></h1>
        <div className="relative mt-12 pb-[10%]">
          <img src={photos.spread} alt="A spread of Thai dishes" className="aspect-[3/2] w-[68%] object-cover shadow-2xl" />
          <img src={photos.sunset} alt="Sunset over the beach" className="absolute right-0 top-[14%] aspect-[3/2] w-[44%] object-cover shadow-2xl" />
        </div>
        <p className="mx-auto mt-6 max-w-md text-center text-white/60"><T>Tap any dish for photos, details and allergens — and pre-order it with your table.</T></p>
      </section>

      <section className="mx-auto max-w-6xl px-5">
        <MenuBrowser />
      </section>

      {/* Make a reservation */}
      <PhotoWindow src={photos.oceanTable} alt="Table by the sea" className="h-[50vh] md:h-[60vh]" shade={0.4}>
        <div>
          <h2 className="font-display text-4xl font-semibold md:text-5xl"><T>Make a reservation</T></h2>
          <a href="/book/" data-open-chat="I would like to book a table" className="mt-6 inline-block rounded-full bg-sun-500 px-7 py-3.5 font-semibold text-white shadow-lg transition hover:bg-sun-600"><T>Find a table</T></a>
        </div>
      </PhotoWindow>
    </div>
  );
}
