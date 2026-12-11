/* eslint-disable @next/next/no-img-element */
import { T } from "@/i18n";

// Pink Salmon's seating areas — every card uses the restaurant's own photo of that space.
const SPACES = [
  { img: "/photos/ps-sand.jpg", title: "On the sand", text: "Bean bags and low tables right on the beach, under woven parasols.", alt: "Bean bags and parasols on the beach" },
  { img: "/photos/ps-deck.jpg", title: "Poolside deck", text: "Deep sofas beside a shallow pool, shaded by linen sails.", alt: "Sofas and tables beside a pool under shade sails" },
  { img: "/photos/ps-terrace.jpg", title: "Terrace", text: "A breezy covered terrace looking out to the sea.", alt: "Covered terrace with tables and a sea view" },
  { img: "/photos/ps-aircon.jpg", title: "Air-con room", text: "A cool indoor room with a hand-drawn mural for hot afternoons.", alt: "Indoor dining room with a mural and wooden tables" },
];

export function SpacesRow() {
  return (
    <section id="spaces" className="scroll-mt-16 py-24">
      <div className="mx-auto max-w-6xl px-5">
        <p className="eyebrow"><T>Spaces</T></p>
        <h2 className="mt-2 max-w-2xl text-4xl font-semibold md:text-6xl"><T>Pick your spot by the sea</T></h2>
      </div>
      <ul className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-5 px-5 pb-4 [scrollbar-width:none] md:scroll-px-[max(1.25rem,calc((100vw-72rem)/2+1.25rem))] md:px-[max(1.25rem,calc((100vw-72rem)/2+1.25rem))] [&::-webkit-scrollbar]:hidden">
        {SPACES.map((s) => (
          <li key={s.title} className="w-[82vw] max-w-[380px] shrink-0 snap-start sm:w-[360px]">
            <figure className="group overflow-hidden rounded-3xl bg-card shadow-sm ring-1 ring-sand-200">
              <div className="aspect-[4/3] overflow-hidden">
                <img src={s.img} alt={s.alt} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
              </div>
              <figcaption className="p-5">
                <h3 className="font-display text-xl font-semibold"><T>{s.title}</T></h3>
                <p className="mt-1.5 text-ink-600"><T>{s.text}</T></p>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
