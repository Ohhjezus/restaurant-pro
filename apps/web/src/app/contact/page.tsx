/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { VisitBlock } from "@/components/VisitBlock";
import { ChannelButtons } from "@/components/ChannelButtons";
import { photos, restaurant } from "@/data/restaurant";
import { T } from "@/i18n";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <div className="bg-sea-950 text-white">
      <SiteHeader />
      <section className="relative h-[45vh] min-h-80">
        <img src={photos.oceanTable} alt="Table by the sea" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-sea-950/60 via-sea-950/30 to-sea-950" />
        <div className="absolute inset-x-0 bottom-0 px-5 pb-6 text-center">
          <h1 data-bar-title="Contact" className="font-display text-6xl font-semibold md:text-8xl"><T>Contact</T></h1>
        </div>
      </section>

      <VisitBlock showMap={false} />

      <section className="px-5 pb-20">
        <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl ring-1 ring-white/10">
          <iframe title="Map: Jomtien Beach Road, Pattaya" src={restaurant.mapsEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-[50vh] w-full border-0 grayscale-[30%]" />
        </div>

        <div className="mx-auto mt-16 grid max-w-5xl gap-10 md:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-semibold"><T>Good to know</T></h2>
            <ul className="mt-5 space-y-3 text-white/85">
              {restaurant.extras.map((x) => <li key={x} className="border-b border-white/10 pb-3"><T>{x}</T></li>)}
              <li className="border-b border-white/10 pb-3"><T vars={{ n: restaurant.maxOnlineGuests }}>{"Groups larger than {n}? Call us and we'll arrange it."}</T></li>
            </ul>
          </div>
          <div className="rounded-3xl bg-white/5 p-8 ring-1 ring-white/10">
            <h2 className="font-display text-3xl font-semibold"><T>Questions?</T></h2>
            <p className="mt-3 text-white/75"><T>Our assistant answers 24/7 in English, Thai and more — bookings, allergies, parking, anything.</T></p>
            <button data-open-chat="Hi! I have a question." className="mt-6 rounded-full bg-sun-500 px-6 py-3 font-semibold transition hover:bg-sun-600 text-on-cta"><T>Chat with us</T></button>
            <p className="mt-6 text-sm text-white/60"><T>Or message us on:</T></p>
            <ChannelButtons size="sm" className="mt-3" />
          </div>
        </div>
      </section>
    </div>
  );
}
