/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { PhotoWindow } from "@/components/PhotoWindow";
import { VisitBlock } from "@/components/VisitBlock";
import { Reveal } from "@/components/Reveal";
import { photos } from "@/data/restaurant";

export const metadata: Metadata = { title: "Our story" };

const values = [
  { icon: "🐟", title: "Market every morning", text: "Prawns, seabass and squid bought fresh from the Jomtien fish market before we open." },
  { icon: "🌿", title: "Pastes made in-house", text: "Curry pastes pounded by hand, herbs picked from our own garden behind the kitchen." },
  { icon: "🌅", title: "Golden-hour tables", text: "Every evening the sun sets into the sea, right in front of your table." },
];

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <PhotoWindow src={photos.beachDining} alt="Guests dining by the ocean" className="h-[70vh] min-h-96" shade={0.45}>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-sun-300">About</p>
          <h1 data-bar-title="Our story" className="font-display mt-3 text-6xl font-semibold md:text-8xl">Our story</h1>
        </div>
      </PhotoWindow>

      <section className="mx-auto grid max-w-6xl items-center gap-14 px-5 py-24 md:grid-cols-2">
        <div className="relative">
          <Reveal><img src={photos.chef} alt="Cook stirring curry in a large pan" loading="lazy" className="aspect-[4/5] w-4/5 rounded-3xl object-cover shadow-xl" /></Reveal>
          <Reveal delay={150} className="absolute -bottom-10 right-0 w-1/2"><img src={photos.spread} alt="Thai dishes on the table" loading="lazy" className="aspect-square w-full rounded-3xl object-cover shadow-2xl ring-8 ring-sand-50" /></Reveal>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sun-600">Since day one</p>
          <h2 className="font-display mt-2 text-4xl font-semibold md:text-5xl">Family recipes, cooked by the sea.</h2>
          <p className="mt-6 text-lg leading-relaxed text-ink-600">
            Sunset Kitchen started as a small family kitchen on Jomtien Beach Road. The recipes are the ones we grew up with —
            sour tom yum, slow massaman, whole seabass with lime — cooked the same way, just with a better view.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-ink-600">
            Our menu stays simple and seasonal. Most dishes are made to share, so order a few for the table and stay for the sunset.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="/menu/" className="rounded-full bg-sea-900 px-6 py-3 font-semibold text-white transition hover:bg-sea-800">See the menu</a>
            <a href="/book/" data-open-chat="I would like to book a table" className="rounded-full px-6 py-3 font-semibold text-sea-900 ring-1 ring-sea-900 transition hover:bg-sea-900 hover:text-white">Book a table</a>
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-20">
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 100} className="h-full">
              <div className="h-full rounded-3xl bg-sand-50 p-8 ring-1 ring-sand-200">
                <p className="text-4xl">{v.icon}</p>
                <h3 className="font-display mt-4 text-2xl font-semibold">{v.title}</h3>
                <p className="mt-2 text-ink-600">{v.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <PhotoWindow src={photos.sunset} alt="Palm trees at sunset" shade={0.3}>
        <p className="font-display max-w-2xl text-3xl font-semibold leading-snug md:text-5xl">“Come hungry, stay for the sunset.”</p>
      </PhotoWindow>

      <VisitBlock />
    </>
  );
}
