/* eslint-disable @next/next/no-img-element */
import { SiteHeader } from "@/components/SiteHeader";
import { MenuBrowser } from "@/components/MenuBrowser";
import { PhotoWindow } from "@/components/PhotoWindow";
import { photos } from "@/data/restaurant";
import { SUNSET, type Brand } from "@/data/brands";
import { T } from "@/i18n";

/** Menu page body, shared by /menu/ (demo) and /pink-salmon/menu/ (client preview). */
export function MenuView({ brand = SUNSET }: { brand?: Brand }) {
  const pink = brand.id === "pink-salmon";
  return (
    <div className="bg-sea-950 text-white">
      <SiteHeader />

      {/* Small title, two overlapping photos (Girl & the Goat style) */}
      <section className="mx-auto max-w-3xl px-5 pb-6 pt-28 md:pt-36">
        <h1 data-bar-title="Menu" className="font-display text-center text-5xl font-semibold lowercase tracking-[0.12em] text-sun-300 md:text-6xl"><T>Menu</T></h1>
        <div className="relative mt-12 pb-[10%]">
          <img src={pink ? "/photos/pink-salmon-food.jpg" : photos.spread} alt={pink ? "Thai dishes and drinks on a wooden table" : "A spread of Thai dishes"} className="aspect-[3/2] w-[68%] object-cover shadow-2xl" />
          <img src={pink ? "/photos/ps-deck.jpg" : photos.sunset} alt={pink ? "Poolside deck with sofas" : "Sunset over the beach"} className="absolute right-0 top-[14%] aspect-[3/2] w-[44%] object-cover shadow-2xl" />
        </div>
        {pink ? (
          <p className="mx-auto mt-6 max-w-md rounded-2xl bg-white/10 p-4 text-center text-sm text-white/80 ring-1 ring-white/15">
            <T>{"Dishes and prices from Pink Salmon's printed menu. All prices in THB, plus 10% service charge. Please tell us about any food allergy before ordering."}</T>
          </p>
        ) : (
          <p className="mx-auto mt-6 max-w-md text-center text-white/60"><T>Tap any dish for photos, details and allergens — and pre-order it with your table.</T></p>
        )}
      </section>

      <section className="mx-auto max-w-6xl px-5">
        <MenuBrowser />
      </section>

      {/* Make a reservation */}
      <PhotoWindow src={pink ? "/photos/ps-lounge.jpg" : photos.seaTable} alt={pink ? "Sofas on the sand under string lights at dusk" : "Table by the sea"} className="h-[50vh] md:h-[60vh]" shade={0.4}>
        <div>
          <h2 className="font-display text-4xl font-semibold md:text-5xl">{pink ? <T>Request a table</T> : <T>Make a reservation</T>}</h2>
          <a href={brand.bookHref} data-open-chat="I would like to book a table" className="mt-6 inline-block rounded-full bg-sun-500 px-7 py-3.5 font-semibold text-on-cta shadow-lg transition hover:bg-sun-600"><T>Find a table</T></a>
        </div>
      </PhotoWindow>
    </div>
  );
}
