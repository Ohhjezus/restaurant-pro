/* eslint-disable @next/next/no-img-element */
import { SiteHeader } from "@/components/SiteHeader";
import { MenuBrowser } from "@/components/MenuBrowser";
import { PhotoWindow } from "@/components/PhotoWindow";
import { photos } from "@/data/restaurant";
import { PINK_SALMON, SUNSET, type Brand } from "@/data/brands";
import { psDishes, psDrinks } from "@/data/pinkMenu";
import Link from "next/link";

const PS_DISH_COUNT = psDishes.length;
const PS_DRINK_COUNT = psDrinks.length;
import { T } from "@/i18n";

/** Menu page body, shared by /menu/ (demo) and /pink-salmon/menu/ (client preview). */
export function MenuView({ brand = SUNSET }: { brand?: Brand }) {
  if (brand.id === "pink-salmon") return <PinkMenuView />;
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
      <PhotoWindow src={photos.seaTable} alt="Table by the sea" className="h-[50vh] md:h-[60vh]" shade={0.4}>
        <div>
          <h2 className="font-display text-4xl font-semibold md:text-5xl"><T>Make a reservation</T></h2>
          <a href={brand.bookHref} data-open-chat="I would like to book a table" className="mt-6 inline-block rounded-full bg-sun-500 px-7 py-3.5 font-semibold text-on-cta shadow-lg transition hover:bg-sun-600"><T>Find a table</T></a>
        </div>
      </PhotoWindow>
    </div>
  );
}

/** Pink Salmon menu: light page, the real menu on white, a quiet request block at the end. */
function PinkMenuView() {
  return (
    <div className="bg-white text-sea-950">
      <SiteHeader />
      <section className="bg-white px-5 pb-2 pt-[4.75rem] lg:bg-sand-50 lg:pb-16 lg:pt-32">
        <div className="mx-auto grid max-w-6xl grid-cols-[1fr_6rem] items-start gap-4 sm:grid-cols-[1fr_9rem] lg:grid-cols-[1fr_1.15fr] lg:items-end lg:gap-14">
          <div>
            <h1 className="text-[2.6rem] font-medium leading-none lg:text-8xl"><T>Menu</T></h1>
            <p className="mt-3 max-w-md text-[13px] leading-relaxed text-ink-600 lg:mt-5 lg:text-[17px]">
              <T>{"Dishes and prices from Pink Salmon's printed menu. All prices in THB, plus 10% service charge. Please tell us about any food allergy before ordering."}</T>
            </p>
            <p className="mt-4 text-sm text-ink-600 max-lg:hidden"><T vars={{ dishes: PS_DISH_COUNT, drinks: PS_DRINK_COUNT }}>{"{dishes} dishes and {drinks} drinks. Tick a dish to add it to a pre-order with your table request."}</T></p>
          </div>
          <img src="/photos/pink-salmon-food.jpg" srcSet="/photos/pink-salmon-food-800.jpg 800w, /photos/pink-salmon-food.jpg 1440w" sizes="(min-width: 768px) 55vw, 100vw" alt="Thai dishes and drinks on a wooden table" fetchPriority="high" className="aspect-[3/2] w-full rounded-[1.5rem] object-cover max-lg:mt-1 max-lg:aspect-square max-lg:rounded-2xl" />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5">
        <MenuBrowser />
      </section>

      <section className="bg-sand-50 px-5 py-16 text-center md:py-24">
        <h2 className="mx-auto max-w-lg text-[2.5rem] font-medium leading-tight md:text-6xl"><T>Your table on the sand</T></h2>
        <p className="mx-auto mt-3 max-w-md text-ink-600"><T>Send a table request any time of day — the team will confirm.</T></p>
        <Link href={PINK_SALMON.bookHref} className="mt-8 inline-flex min-h-[52px] items-center justify-center rounded-full bg-sun-500 px-8 font-semibold text-on-cta transition hover:bg-sun-600"><T>Request a table</T></Link>
      </section>
    </div>
  );
}
