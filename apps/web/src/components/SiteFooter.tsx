import Link from "next/link";
import { restaurant } from "@/data/restaurant";

export function SiteFooter() {
  return (
    <footer className="bg-sea-950 text-[#e3eef0]">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl text-white">Sunset <span className="text-sun-300">Kitchen</span></p>
          <p className="mt-3 text-sm opacity-75">{restaurant.tagline}.</p>
        </div>
        <div className="text-sm">
          <p className="mb-3 font-semibold text-white">Visit</p>
          <p className="opacity-75">{restaurant.address}</p>
          <a href={restaurant.phoneHref} className="mt-2 inline-block opacity-90 hover:text-sun-300">📞 {restaurant.phone}</a>
        </div>
        <div className="text-sm">
          <p className="mb-3 font-semibold text-white">Explore</p>
          <div className="grid grid-cols-2 gap-2 opacity-80">
            <Link href="/menu/">Menu</Link><Link href="/book/">Book</Link>
            <Link href="/about/">About</Link><Link href="/gallery/">Gallery</Link>
            <Link href="/faq/">FAQ</Link><Link href="/contact/">Contact</Link>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-2 px-5 py-5 text-xs opacity-60">
          <span>Sunset Kitchen is a fictional restaurant used as a product demo.</span>
          <span>Photos: Unsplash · Website &amp; AI assistant by Burma Digital</span>
        </div>
      </div>
    </footer>
  );
}
