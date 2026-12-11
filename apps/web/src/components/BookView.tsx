/* eslint-disable @next/next/no-img-element */
import { SiteHeader } from "@/components/SiteHeader";
import { OpenChatOnLoad } from "@/components/OpenChatOnLoad";
import { photos, restaurant } from "@/data/restaurant";
import { SUNSET, type Brand } from "@/data/brands";
import { T } from "@/i18n";

/** Booking page body, shared by /book/ (demo) and /pink-salmon/book/ (client preview). */
export function BookView({ brand = SUNSET }: { brand?: Brand }) {
  const pink = brand.id === "pink-salmon";
  return (
    <section className="relative min-h-[90vh] overflow-hidden text-white">
      <img src={pink ? "/photos/ps-lounge.jpg" : photos.oceanTable} alt={pink ? "Sofas on the sand under string lights at dusk" : "Table by the sea"} className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-sea-950/90 via-sea-950/60 to-sea-950/20" />
      <SiteHeader />
      <div className="relative mx-auto flex min-h-[90vh] max-w-6xl flex-col justify-center px-5 pb-24 pt-32">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sun-300">{pink ? <T>Table requests</T> : <T>Book a table</T>}</p>
        <h1 className="mt-3 max-w-xl text-5xl font-semibold leading-tight md:text-6xl">{pink ? <T>Your table on the sand is a message away.</T> : <T>Your table by the sea is a message away.</T>}</h1>
        <p className="mt-5 max-w-lg text-lg text-white/80">
          {pink
            ? <T>{"Tell our assistant the day, time, number of guests and where you'd like to sit — in any language. The team will confirm your request."}</T>
            : <T>Tell our assistant the day, time and number of guests — in any language. It checks our opening hours and confirms in seconds.</T>}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button data-open-chat="I would like to book a table" className="rounded-full bg-sun-500 px-7 py-4 font-semibold transition hover:bg-sun-600">{pink ? <T>Start a request</T> : <T>Start booking</T>}</button>
          {pink ? (
            <button data-open-chat="I'd like to plan a private event or party" className="rounded-full bg-white/15 px-7 py-4 font-semibold ring-1 ring-white/25 backdrop-blur-md hover:bg-white/25"><T>Plan an event</T></button>
          ) : (
            <a href={restaurant.phoneHref} className="rounded-full bg-white/15 px-7 py-4 font-semibold backdrop-blur-md hover:bg-white/25"><T>Prefer to call?</T></a>
          )}
        </div>
        {pink ? (
          <p className="mt-8 text-sm text-white/60"><T>Preview: opening hours, group sizes and phone details are being confirmed with the restaurant.</T></p>
        ) : (
          <p className="mt-8 text-sm text-white/60"><T vars={{ n: restaurant.maxOnlineGuests }}>{"Groups over {n} people: please call us. Closed on Mondays."}</T></p>
        )}
      </div>
      <OpenChatOnLoad message="" />
    </section>
  );
}
