/* eslint-disable @next/next/no-img-element */
import { SiteHeader } from "@/components/SiteHeader";
import { OpenChatOnLoad } from "@/components/OpenChatOnLoad";
import { photos, restaurant } from "@/data/restaurant";
import { SUNSET, type Brand } from "@/data/brands";
import { T } from "@/i18n";
import { BookingForm } from "@/components/BookingForm";

/** Booking page body, shared by /book/ (demo) and /pink-salmon/book/ (client preview). */
export function BookView({ brand = SUNSET }: { brand?: Brand }) {
  if (brand.id === "pink-salmon") return <PinkBook />;
  return (
    <section className="relative min-h-[90vh] overflow-hidden text-white">
      <img src={photos.oceanTable} alt="Table by the sea" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-sea-950/90 via-sea-950/60 to-sea-950/20" />
      <SiteHeader />
      <div className="relative mx-auto flex min-h-[90vh] max-w-6xl flex-col justify-center px-5 pb-24 pt-32">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sun-300"><T>Book a table</T></p>
        <h1 className="mt-3 max-w-xl text-5xl font-semibold leading-tight md:text-6xl"><T>Your table by the sea is a message away.</T></h1>
        <p className="mt-5 max-w-lg text-lg text-white/80"><T>Tell our assistant the day, time and number of guests — in any language. It checks our opening hours and confirms in seconds.</T></p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button data-open-chat="I would like to book a table" className="rounded-full bg-sun-500 px-7 py-4 font-semibold transition hover:bg-sun-600 text-on-cta"><T>Start booking</T></button>
          <a href={restaurant.phoneHref} className="rounded-full bg-white/15 px-7 py-4 font-semibold backdrop-blur-md hover:bg-white/25"><T>Prefer to call?</T></a>
        </div>
        <p className="mt-8 text-sm text-white/60"><T vars={{ n: restaurant.maxOnlineGuests }}>{"Groups over {n} people: please call us. Closed on Mondays."}</T></p>
      </div>
      <OpenChatOnLoad message="" />
    </section>
  );
}

/** Pink Salmon: light page, the request form first, the concierge as the alternative. */
function PinkBook() {
  return (
    <div className="bg-white text-sea-950 lg:bg-sand-50">
      <SiteHeader />
      <section className="mx-auto grid max-w-6xl gap-10 px-5 pb-16 pt-20 lg:grid-cols-[1fr_1.1fr] lg:gap-x-16 lg:pb-24 lg:pt-32">
        <div className="lg:col-start-1 lg:row-start-1">
          <h1 className="max-lg:text-[2.75rem] text-[3.25rem] font-medium leading-[1.02] lg:text-7xl"><T>Request a table</T></h1>
          <p className="mt-5 max-w-md text-[17px] leading-relaxed text-ink-600"><T>Fill in the form, or let our concierge take your request in any language. The team will confirm by phone.</T></p>
        </div>
        <div className="lg:col-start-2 lg:row-span-3 lg:row-start-1"><BookingForm /></div>
        <div className="lg:col-start-1 lg:row-start-2">
          <div className="border-y border-sand-200 py-6 max-lg:rounded-[1.5rem] max-lg:border-0 max-lg:bg-[#fbeee9] max-lg:p-6">
            <p className="font-display text-[1.75rem] font-semibold leading-tight"><T>Prefer to chat?</T></p>
            <p className="mt-1 text-ink-600"><T>Our AI concierge answers instantly and can note your seating wishes.</T></p>
            <button data-open-chat="I would like to book a table" className="mt-5 inline-flex min-h-[52px] items-center rounded-full px-6 font-semibold text-sea-950 ring-1 ring-sea-950/25 transition hover:bg-sea-950/[0.04] hover:ring-sea-950/50 max-lg:bg-white"><T>Chat with the concierge</T></button>
          </div>
          <p className="mt-6 text-sm text-ink-600"><T>Preview: opening hours, group sizes and phone details are being confirmed with the restaurant.</T></p>
        </div>
        <img src="/photos/ps-deck.jpg" srcSet="/photos/ps-deck-800.jpg 800w, /photos/ps-deck.jpg 1400w" sizes="(min-width: 768px) 45vw, 100vw" alt="Sofas and tables beside a pool under shade sails" className="aspect-[3/2] w-full rounded-[1.5rem] object-cover lg:col-start-1 lg:row-start-3" />
      </section>
    </div>
  );
}
