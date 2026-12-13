"use client";
/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useBrand } from "@/components/BrandProvider";
import { T } from "@/i18n";
import { PinkFooter } from "@/components/PinkFooter";

export function SiteFooter() {
  const brand = useBrand();
  if (brand.id === "pink-salmon") return <PinkFooter />;
  const links = [...brand.nav.filter((l) => l.label !== "Home"), { href: brand.bookHref, label: "Book" }];
  return (
    <footer className="bg-sea-950 text-white/80">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-3">
        <div>
          {brand.logo ? (
            <img src={brand.logo.light} alt={brand.logo.alt} className="h-20 w-auto" loading="lazy" />
          ) : (
            <p className="font-display text-2xl text-white">Sunset <span className="text-sun-300">Kitchen</span></p>
          )}
          <p className="mt-3 text-sm text-white/75"><T>{brand.tagline}</T>.</p>
        </div>
        <div className="text-sm">
          <p className="mb-3 font-semibold text-white"><T>Visit</T></p>
          <p className="text-white/75">{brand.address}</p>
          {brand.phone ? (
            <a href={brand.phone.href} className="mt-1 inline-block py-2 text-white/90 hover:text-sun-300">{brand.phone.label}</a>
          ) : (
            <p className="mt-2 text-white/60"><T>Phone & email: to be confirmed</T></p>
          )}
        </div>
        <div className="text-sm">
          <p className="mb-3 font-semibold text-white"><T>Explore</T></p>
          <div className="-my-2 grid grid-cols-2 gap-x-2 text-white/80 [&>a]:block [&>a]:py-2.5 [&>a]:transition [&>a:hover]:text-sun-300">
            {links.map((l) => <Link key={l.href + l.label} href={l.href}><T>{l.label}</T></Link>)}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-2 px-5 py-5 text-xs text-white/60">
          <span><T>{brand.footerNote}</T></span>
          <span><T>{brand.credits}</T></span>
        </div>
      </div>
    </footer>
  );
}
