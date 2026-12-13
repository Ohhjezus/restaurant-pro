import { restaurant } from "@/data/restaurant";
import { ChannelButtons } from "@/components/ChannelButtons";
import { T } from "@/i18n";
import { HoursDays } from "@/components/HoursDays";
import { MapToggle } from "@/components/MapToggle";
import { photos } from "@/data/restaurant";
import { SUNSET, type Brand } from "@/data/brands";

const short = (d: string) => d.slice(0, 3);

/** Opening hours grouped like a printed card: "Tue – Thu · 11:00 – 23:00". Week starts Tuesday (Monday is the day off). */
export function groupedHours() {
  const order = [2, 3, 4, 5, 6, 0, 1].map((dow) => restaurant.hours.find((h) => h.dow === dow)!);
  const groups: { from: string; to: string; label: string; closed: boolean }[] = [];
  for (const h of order) {
    const label = h.open ? `${h.open} – ${h.close}` : "Closed";
    const last = groups[groups.length - 1];
    if (last && last.label === label) last.to = h.day;
    else groups.push({ from: h.day, to: h.day, label, closed: !h.open });
  }
  return groups.map((g) => ({ days: g.from === g.to ? g.from : `${short(g.from)} – ${short(g.to)}`, label: g.label, closed: g.closed }));
}

/** Address · hours · contact in three columns (stacked on phones). Unconfirmed details show "To be confirmed". */
export function VisitBlock({ id, brand = SUNSET, showMap = true }: { id?: string; brand?: Brand; showMap?: boolean }) {
  return (
    <section id={id} className="relative scroll-mt-16 overflow-hidden px-5 py-20 text-white [clip-path:inset(0)]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={brand.id === "sunset" ? photos.seaTable : "/photos/ps-lounge.jpg"} alt="" aria-hidden loading="lazy" className="fixed inset-0 h-[100lvh] w-full scale-110 object-cover blur-md" />
      <div className="absolute inset-0 bg-sea-950/55" />
      {brand.id !== "sunset" && (
        <div className="relative mx-auto mb-10 max-w-5xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold">04 / <T>Visit us</T></p>
          <h2 className="mt-2 text-4xl font-semibold md:text-6xl"><T>Your beachfront escape awaits.</T></h2>
        </div>
      )}
      <div className="relative mx-auto grid max-w-5xl gap-5 text-center md:grid-cols-3">
        <div className="glass rounded-3xl p-7">
          <h2 className="font-display text-3xl font-semibold"><T>Address</T></h2>
          <p className="mt-5 text-lg text-white/85">{brand.id === "sunset" ? brand.address : `${brand.name}, ${brand.address}`}</p>
          <div className="mx-auto mt-6 flex max-w-56 flex-col gap-3">
            {showMap && <MapToggle query={brand.mapQuery} />}
            <a href={brand.bookHref} data-open-chat="I would like to book a table" className="rounded-full bg-sun-500 px-5 py-3 font-semibold transition hover:bg-sun-600 text-on-cta"><T>Reservations</T></a>
          </div>
        </div>
        <div className="glass rounded-3xl p-7">
          <h2 className="font-display text-3xl font-semibold"><T>Hours</T></h2>
          {brand.hoursConfirmed ? (
            <>
              <dl className="mt-5 space-y-4 text-lg">
                {groupedHours().map((g) => (
                  <div key={g.days}>
                    <dt className="font-semibold"><HoursDays days={g.days} /></dt>
                    <dd className={g.closed ? "text-sun-300" : "text-white/85"}><T>{g.label}</T></dd>
                  </div>
                ))}
              </dl>
              <p className="mt-5 text-sm text-white/60"><T>Last online booking 1 hour before closing</T></p>
            </>
          ) : (
            <>
              <p className="mt-5 text-lg text-white/85"><T>Opening hours to be confirmed</T></p>
              <p className="mt-2 text-sm text-white/60"><T>Exact times coming soon — ask us in the chat.</T></p>
            </>
          )}
        </div>
        <div className="glass rounded-3xl p-7">
          <h2 className="font-display text-3xl font-semibold"><T>Contact</T></h2>
          {brand.phone ? (
            <>
              <p className="mt-5 text-lg"><a href={brand.phone.href} className="inline-block py-2 underline decoration-white/40 underline-offset-4 hover:text-sun-300">{brand.phone.label}</a></p>
              {brand.email && <p className="mt-3 text-lg"><a href={`mailto:${brand.email}`} className="break-all underline decoration-white/40 underline-offset-4 hover:text-sun-300">{brand.email}</a></p>}
              <div className="mt-6 flex justify-center"><ChannelButtons size="sm" variant="text" /></div>
            </>
          ) : (
            <>
              <p className="mt-5 text-lg text-white/85"><T>Phone and email to be confirmed</T></p>
              <button data-open-chat="" className="mt-6 rounded-full bg-white/15 px-5 py-3 font-semibold ring-1 ring-white/25 backdrop-blur-md transition hover:bg-white/25"><T>Message us here</T></button>
            </>
          )}
        </div>
        <div id="visit-map" className="md:col-span-3" />
      </div>
    </section>
  );
}
