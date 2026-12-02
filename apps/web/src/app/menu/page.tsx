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

      {/* Title over two photos */}
      <section className="relative grid h-[58vh] min-h-96 grid-cols-2">
        <img src={photos.spread} alt="A spread of Thai dishes" className="h-full w-full object-cover" />
        <img src={photos.sunset} alt="Sunset over the beach" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-sea-950/60 via-sea-950/30 to-sea-950" />
        <div className="absolute inset-x-0 bottom-0 px-5 pb-10 text-center">
          <h1 data-bar-title="Menu" className="font-display text-6xl font-semibold md:text-8xl"><T>Menu</T></h1>
          <p className="mx-auto mt-3 max-w-md text-white/75"><T>Tap any dish for photos, details and allergens — and pre-order it with your table.</T></p>
        </div>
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
