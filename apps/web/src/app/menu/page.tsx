/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { MenuBrowser } from "@/components/MenuBrowser";
import { photos } from "@/data/restaurant";

export const metadata: Metadata = { title: "Menu" };

export default function MenuPage() {
  return (
    <>
      <section className="relative h-[46vh] min-h-80 overflow-hidden text-white">
        <img src={photos.spread} alt="A spread of Thai dishes" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-sea-950/70 to-sea-950/80" />
        <SiteHeader />
        <div className="relative mx-auto flex h-full max-w-6xl flex-col justify-end px-5 pb-10">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sun-300">Our menu</p>
          <h1 className="mt-2 text-5xl font-semibold md:text-6xl">Made fresh, every day.</h1>
          <p className="mt-3 max-w-lg text-white/80">Tap any dish for details and allergens — and pre-order it with your table.</p>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5">
        <MenuBrowser />
      </section>
    </>
  );
}
