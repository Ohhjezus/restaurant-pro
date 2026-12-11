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

/** Pink Salmon: form-based request and AI concierge side by side. */
function PinkBook() {
  return (
    <section className="relative overflow-hidden text-white">
      <img src="/photos/ps-lounge.jpg" alt="Sofas on the sand under string lights at dusk" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-sea-950/85 via-sea-950/75 to-sea-950/95 md:bg-gradient-to-r md:from-sea-950/90 md:via-sea-950/70 md:to-sea-950/40" />
      <SiteHeader />
      <div className="relative mx-auto grid max-w-6xl items-start gap-8 px-5 pb-20 pt-28 md:grid-cols-[1fr_1.05fr] md:gap-x-14 md:gap-y-8 md:pt-36">
        <div className="md:col-start-1 md:row-start-1">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold"><T>Table requests</T></p>
          <h1 className="mt-3 text-5xl font-semibold leading-[1.05] md:text-6xl"><T>Your table on the sand is a message away.</T></h1>
          <p className="mt-5 max-w-md text-lg text-white/80"><T>Fill in the form, or let our concierge take your request in any language. The team will confirm by phone.</T></p>
        </div>
        <div className="md:col-start-2 md:row-span-2 md:row-start-1"><BookingForm /></div>
        <div className="md:col-start-1 md:row-start-2">
          <div className="rounded-3xl bg-white/[0.07] p-5 ring-1 ring-white/15 backdrop-blur-sm">
            <p className="font-display text-2xl font-semibold"><T>Prefer to chat?</T></p>
            <p className="mt-1 text-sm text-white/70"><T>Our AI concierge answers instantly and can note your seating wishes.</T></p>
            <button data-open-chat="I would like to book a table" className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-white/90 px-5 text-sm font-semibold text-sea-950 transition hover:bg-white"><T>Chat with the concierge</T> <span aria-hidden>→</span></button>
          </div>
          <p className="mt-6 text-sm text-white/60"><T>Preview: opening hours, group sizes and phone details are being confirmed with the restaurant.</T></p>
        </div>
      </div>
    </section>
  );
}
