import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { DishCard } from "@/components/DishCard";
import { dishes, restaurant } from "@/data/restaurant";

const signature = dishes.filter((d) => d.tags.includes("signature")).slice(0, 4);

const highlights = [
  { icon: "🌅", title: "Sunset sea view", text: "Tables facing Jomtien Beach — request one when you book." },
  { icon: "🔥", title: "Real Thai kitchen", text: "Family recipes, fresh herbs and seafood from the morning market." },
  { icon: "🌙", title: "Open late", text: "Dinner until 23:00, and until 23:30 on Friday and Saturday." },
];

const channels = [
  { name: "Website chat", icon: "💬", status: "Live" },
  { name: "Telegram", icon: "✈️", status: "Soon" },
  { name: "LINE", icon: "🟢", status: "Soon" },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="bg-waves relative overflow-hidden text-white">
        <SiteHeader />
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-32 md:grid-cols-[1.2fr_1fr] md:pb-28 md:pt-40">
          <div>
            <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-sm backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-emerald-400" /> Open today 11:00 – 23:00 · Jomtien Beach
            </p>
            <h1 className="text-5xl font-semibold leading-[1.05] md:text-7xl">
              Thai food,<br />sea breeze,<br /><span className="text-sun-300">golden hour.</span>
            </h1>
            <p className="mt-6 max-w-md text-lg text-white/80">{restaurant.tagline}. Book in seconds — our assistant answers 24/7, in your language.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/book/" className="rounded-full bg-sun-500 px-7 py-4 font-semibold shadow-lg shadow-sun-600/30 transition hover:bg-sun-600">🍽 Book a table</Link>
              <Link href="/menu/" className="rounded-full border border-white/40 px-7 py-4 font-semibold transition hover:bg-white/10">View menu</Link>
              <a href={restaurant.phoneHref} className="rounded-full px-5 py-4 font-semibold text-white/85 transition hover:text-white">📞 Call us</a>
            </div>
          </div>

          {/* Assistant preview card */}
          <div className="relative">
            <div className="absolute -inset-6 rounded-[2rem] bg-sun-500/20 blur-2xl" aria-hidden />
            <div className="relative rounded-3xl bg-white p-5 text-ink-900 shadow-2xl">
              <div className="flex items-center gap-3 border-b border-sand-200 pb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-sea-900 text-lg">🌅</div>
                <div>
                  <p className="font-semibold">Sunset Kitchen assistant</p>
                  <p className="text-xs text-leaf-600">● Online · replies instantly</p>
                </div>
              </div>
              <div className="space-y-3 py-4 text-sm">
                <p className="ml-auto w-fit max-w-[80%] rounded-2xl rounded-br-sm bg-sun-500 px-4 py-2.5 text-white">Table for 4 on Friday at 7:30pm? 🙏</p>
                <p className="w-fit max-w-[85%] rounded-2xl rounded-bl-sm bg-sand-100 px-4 py-2.5">Of course! Friday 19:30 for 4 people. Could I have your name and phone number?</p>
                <p className="ml-auto w-fit max-w-[80%] rounded-2xl rounded-br-sm bg-sun-500 px-4 py-2.5 text-white">มีเมนูมังสวิรัติไหมครับ</p>
                <p className="w-fit max-w-[85%] rounded-2xl rounded-bl-sm bg-sand-100 px-4 py-2.5">มีครับ — Vegetable Spring Rolls และ Tofu Pad Krapow 🌿</p>
              </div>
              <Link href="/book/" className="block rounded-2xl bg-sea-900 py-3 text-center text-sm font-semibold text-white transition hover:bg-sea-800">Try the assistant →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="mx-auto -mt-10 grid max-w-6xl gap-4 px-5 md:grid-cols-3">
        {highlights.map((h) => (
          <div key={h.title} className="relative rounded-3xl bg-white p-6 shadow-md ring-1 ring-sand-200">
            <span className="text-3xl">{h.icon}</span>
            <h3 className="mt-3 text-xl font-semibold">{h.title}</h3>
            <p className="mt-1.5 text-sm text-ink-600">{h.text}</p>
          </div>
        ))}
      </section>

      {/* Signature dishes */}
      <section className="mx-auto max-w-6xl px-5 py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-sun-600">Chef&apos;s picks</p>
            <h2 className="mt-2 text-4xl font-semibold md:text-5xl">Signature dishes</h2>
          </div>
          <Link href="/menu/" className="font-semibold text-sea-900 underline-offset-4 hover:underline">Full menu →</Link>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {signature.map((d) => <DishCard key={d.id} dish={d} />)}
        </div>
      </section>

      {/* Assistant / channels */}
      <section className="bg-sand-100">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-24 md:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-sun-600">Book your way</p>
            <h2 className="mt-2 text-4xl font-semibold md:text-5xl">Ask anything, any time, in any language.</h2>
            <p className="mt-5 text-lg text-ink-600">Menu questions, allergies, sea-view tables or a booking for tonight — our assistant answers instantly and confirms your table in seconds.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              {channels.map((c) => (
                <span key={c.name} className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-medium shadow-sm ring-1 ring-sand-200">
                  {c.icon} {c.name}
                  <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase ${c.status === "Live" ? "bg-leaf-100 text-leaf-600" : "bg-sand-200 text-ink-600"}`}>{c.status}</span>
                </span>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              ["24/7", "always answering"],
              ["4", "languages"],
              ["< 5 sec", "to reply"],
              ["0", "missed calls"],
            ].map(([n, l]) => (
              <div key={l} className="rounded-3xl bg-white p-6 text-center shadow-sm ring-1 ring-sand-200">
                <p className="font-display text-4xl font-semibold text-sea-900">{n}</p>
                <p className="mt-1 text-sm text-ink-600">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visit */}
      <section className="mx-auto max-w-6xl px-5 py-24">
        <div className="grid overflow-hidden rounded-[2rem] bg-sea-900 text-white md:grid-cols-2">
          <div className="p-10 md:p-14">
            <h2 className="text-4xl font-semibold">Come watch the sunset with us</h2>
            <p className="mt-4 text-white/75">{restaurant.address}</p>
            <ul className="mt-8 space-y-2 text-sm">
              {restaurant.hours.map((h) => (
                <li key={h.day} className="flex justify-between border-b border-white/10 pb-2">
                  <span className="text-white/75">{h.day}</span>
                  <span className={h.open ? "" : "text-sun-300"}>{h.open ? `${h.open} – ${h.close}` : "Closed"}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/book/" className="rounded-full bg-sun-500 px-6 py-3 font-semibold transition hover:bg-sun-600">Book a table</Link>
              <a href={restaurant.phoneHref} className="rounded-full border border-white/40 px-6 py-3 font-semibold transition hover:bg-white/10">📞 {restaurant.phone}</a>
            </div>
          </div>
          <div className="bg-waves relative min-h-72">
            <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
              <span className="text-6xl">📍</span>
              <p className="mt-4 font-display text-2xl">Jomtien Beach Road</p>
              <p className="mt-1 text-sm text-white/70">Map coming with the Contact page</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
