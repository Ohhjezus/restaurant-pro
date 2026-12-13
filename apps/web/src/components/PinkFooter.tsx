/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { PINK_SALMON as brand } from "@/data/brands";
import { T } from "@/i18n";

/** Pink Salmon footer: light, with the full logo. Unconfirmed contact details say so. */
export function PinkFooter() {
  const links = [...brand.nav.filter((l) => l.label !== "Home"), { href: brand.bookHref, label: "Request a table" }];
  return (
    <footer className="border-t border-sand-200 bg-white text-sea-950">
      <div className="mx-auto grid max-w-6xl grid-cols-[5.5rem_1fr] gap-x-6 gap-y-6 px-5 pb-8 pt-10 md:grid-cols-[1.2fr_1fr_1fr] md:gap-10 md:pb-12 md:pt-20">
        <div>
          <img src="/photos/pink-salmon-logo.webp" alt={brand.name} width={640} height={631} loading="lazy" className="w-[5.5rem] md:w-44" />
        </div>
        <div>
          <p className="font-display text-xl font-semibold md:text-2xl"><T>Visit</T></p>
          <p className="mt-2 text-[15px] text-ink-600 md:mt-3 md:text-base">{brand.name}<br />{brand.address}</p>
        </div>
        <div className="col-span-2 md:col-span-1">
          <p className="font-display text-xl font-semibold md:text-2xl"><T>Explore</T></p>
          <ul className="mt-1 flex flex-wrap gap-x-6 md:mt-2 md:grid md:grid-cols-2 md:gap-x-4">
            {links.map((l) => (
              <li key={l.href + l.label}><Link href={l.href} className="inline-flex min-h-11 min-w-11 items-center text-ink-600 underline-offset-4 transition hover:text-sea-950 hover:underline"><T>{l.label}</T></Link></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-sand-200">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 pb-24 pt-5 text-xs leading-relaxed text-ink-600 md:flex-row md:justify-between md:gap-8 md:pb-6">
          <span className="max-w-2xl"><T>{brand.footerNote}</T></span>
          <span className="shrink-0"><T>{brand.credits}</T></span>
        </div>
      </div>
    </footer>
  );
}
