/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { OpenChatOnLoad } from "@/components/OpenChatOnLoad";
import { photos, restaurant } from "@/data/restaurant";

export const metadata: Metadata = { title: "Book a table" };

export default function BookPage() {
  return (
    <section className="relative min-h-[90vh] overflow-hidden text-white">
      <img src={photos.oceanTable} alt="Table by the sea" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-sea-950/90 via-sea-950/60 to-sea-950/20" />
      <SiteHeader />
      <div className="relative mx-auto flex min-h-[90vh] max-w-6xl flex-col justify-center px-5 pb-24 pt-32">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sun-300">Book a table</p>
        <h1 className="mt-3 max-w-xl text-5xl font-semibold leading-tight md:text-6xl">Your table by the sea is a message away.</h1>
        <p className="mt-5 max-w-lg text-lg text-white/80">Tell our assistant the day, time and number of guests — in any language. It checks our opening hours and confirms in seconds.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button data-open-chat="I would like to book a table" className="rounded-full bg-sun-500 px-7 py-4 font-semibold transition hover:bg-sun-600">💬 Start booking</button>
          <a href={restaurant.phoneHref} className="rounded-full bg-white/15 px-7 py-4 font-semibold backdrop-blur-md hover:bg-white/25">📞 Prefer to call?</a>
        </div>
        <p className="mt-8 text-sm text-white/60">Groups over {restaurant.maxOnlineGuests} people: please call us. Closed on Mondays.</p>
      </div>
      <OpenChatOnLoad message="" />
    </section>
  );
}
