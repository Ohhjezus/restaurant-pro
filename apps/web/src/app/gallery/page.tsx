import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { PhotoWindow } from "@/components/PhotoWindow";
import { GalleryGrid, type Shot } from "@/components/GalleryGrid";
import { dishes, photos } from "@/data/restaurant";
import { T } from "@/i18n";

export const metadata: Metadata = { title: "Gallery" };

const dish = (id: string) => dishes.find((d) => d.id === id)!;
const shots: Shot[] = [
  { src: photos.hero, alt: "Tables on the deck overlooking the sea", kind: "Place" },
  { src: dish("seabass").photo, alt: "Grilled seabass with lime", kind: "Food" },
  { src: photos.lanterns, alt: "The beach terrace at night", kind: "Place" },
  { src: dish("tom-yum").photo, alt: "Tom yum goong", kind: "Food" },
  { src: photos.wokFire, alt: "Wok fire in the kitchen", kind: "Place" },
  { src: dish("mango").photo, alt: "Mango sticky rice", kind: "Food" },
  { src: photos.beachSunset, alt: "Golden hour on the beach", kind: "Place" },
  { src: dish("pad-thai").photo, alt: "Pad thai with prawns", kind: "Food" },
  { src: photos.oceanTable, alt: "A table by the sea", kind: "Place" },
  { src: dish("satay").photo, alt: "Chicken satay", kind: "Food" },
  { src: photos.sunset, alt: "Palm trees at sunset", kind: "Place" },
  { src: dish("salmon").photo, alt: "Seared salmon with lime", kind: "Food" },
  { src: photos.beachDining, alt: "Dinner by the ocean", kind: "Place" },
  { src: dish("green-curry").photo, alt: "Green curry chicken", kind: "Food" },
  { src: dish("squid").photo, alt: "Grilled squid", kind: "Food" },
  { src: dish("coconut-ice-cream").photo, alt: "Coconut ice cream", kind: "Food" },
];

export default function GalleryPage() {
  return (
    <div className="bg-sea-950 text-white">
      <SiteHeader />
      <PhotoWindow src={photos.lanterns} alt="The beach terrace at night" className="h-[55vh] min-h-80" shade={0.45}>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-sun-300"><T>Gallery</T></p>
          <h1 data-bar-title="Gallery" className="font-display mt-3 text-6xl font-semibold md:text-8xl"><T>Food & sunsets</T></h1>
        </div>
      </PhotoWindow>
      <section className="mx-auto max-w-6xl px-4 py-14">
        <GalleryGrid shots={shots} />
        <p className="mt-10 text-center text-xs text-white/50"><T>Demo photos from Unsplash · tap a photo to view it full screen</T></p>
      </section>
    </div>
  );
}
