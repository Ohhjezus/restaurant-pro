import Link from "next/link";
import { restaurant } from "@/data/restaurant";
import { T } from "@/i18n";

export function SiteFooter() {
  return (
    <footer className="bg-sea-950 text-[#e3eef0]">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl text-white">Sunset <span className="text-sun-300">Kitchen</span></p>
          <p className="mt-3 text-sm opacity-75"><T>{restaurant.tagline}</T>.</p>
        </div>
        <div className="text-sm">
          <p className="mb-3 font-semibold text-white"><T>Visit</T></p>
          <p className="opacity-75">{restaurant.address}</p>
          <a href={restaurant.phoneHref} className="mt-2 inline-block opacity-90 hover:text-sun-300">{restaurant.phone}</a>
        </div>
        <div className="text-sm">
          <p className="mb-3 font-semibold text-white"><T>Explore</T></p>
          <div className="-my-2 grid grid-cols-2 gap-x-2 opacity-80 [&>a]:block [&>a]:py-2.5 [&>a]:transition [&>a:hover]:text-sun-300">
            <Link href="/menu/"><T>Menu</T></Link><Link href="/book/"><T>Book</T></Link>
            <Link href="/about/"><T>About</T></Link><Link href="/gallery/"><T>Gallery</T></Link>
            <Link href="/faq/"><T>FAQ</T></Link><Link href="/contact/"><T>Contact</T></Link>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-2 px-5 py-5 text-xs opacity-60">
          <span><T>Sunset Kitchen is a fictional restaurant used as a product demo.</T></span>
          <span><T>Photos: Unsplash · Website & AI assistant by Burma Digital</T></span>
        </div>
      </div>
    </footer>
  );
}
