import { restaurant } from "@/data/restaurant";
import { ChannelButtons } from "@/components/ChannelButtons";
import { T } from "@/i18n";
import { HoursDays } from "@/components/HoursDays";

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

/** Address · hours · contact in three columns (stacked on phones). */
export function VisitBlock({ id }: { id?: string }) {
  return (
    <section id={id} className="bg-sea-950 px-5 py-20 text-white">
      <div className="mx-auto grid max-w-5xl gap-14 text-center md:grid-cols-3">
        <div>
          <h2 className="font-display text-3xl font-semibold"><T>Address</T></h2>
          <p className="mt-5 text-lg text-white/85">{restaurant.address}</p>
          <div className="mx-auto mt-6 flex max-w-56 flex-col gap-3">
            <a href={restaurant.mapsUrl} target="_blank" rel="noopener noreferrer" className="rounded-xl bg-white/10 px-5 py-3 font-semibold transition hover:bg-white/20"><T>Directions ↗</T></a>
            <a href="/book/" data-open-chat="I would like to book a table" className="rounded-xl bg-sun-500 px-5 py-3 font-semibold transition hover:bg-sun-600"><T>Reservations</T></a>
          </div>
        </div>
        <div>
          <h2 className="font-display text-3xl font-semibold"><T>Hours</T></h2>
          <dl className="mt-5 space-y-4 text-lg">
            {groupedHours().map((g) => (
              <div key={g.days}>
                <dt className="font-semibold"><HoursDays days={g.days} /></dt>
                <dd className={g.closed ? "text-sun-300" : "text-white/85"}><T>{g.label}</T></dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-sm text-white/50"><T>Last online booking 1 hour before closing</T></p>
        </div>
        <div>
          <h2 className="font-display text-3xl font-semibold"><T>Contact</T></h2>
          <p className="mt-5 text-lg"><a href={restaurant.phoneHref} className="underline decoration-white/40 underline-offset-4 hover:text-sun-300">{restaurant.phone}</a></p>
          <p className="mt-3 text-lg"><a href={`mailto:${restaurant.email}`} className="break-all underline decoration-white/40 underline-offset-4 hover:text-sun-300">{restaurant.email}</a></p>
          <h3 className="font-display mt-8 text-2xl font-semibold"><T>Pre-order</T></h3>
          <p className="mt-3"><a href="/menu/" className="underline decoration-white/40 underline-offset-4 hover:text-sun-300"><T>Order with your table →</T></a></p>
          <p className="mt-3"><button data-open-chat="Hi! I have a question." className="underline decoration-white/40 underline-offset-4 hover:text-sun-300"><T>Chat with us 24/7 →</T></button></p>
          <ChannelButtons size="sm" className="mt-5 justify-center" />
        </div>
      </div>
    </section>
  );
}
