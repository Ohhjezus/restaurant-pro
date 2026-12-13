/* eslint-disable @next/next/no-img-element */
import type { Dish } from "@/data/restaurant";
import { MenuText } from "@/i18n";

export function DishCard({ dish }: { dish: Dish }) {
  return (
    <a href={`${dish.id.startsWith("ps-") ? "/pink-salmon/menu/" : "/menu/"}?dish=${dish.id}`} className="group block overflow-hidden rounded-3xl bg-card shadow-sm ring-1 ring-sand-200 transition hover:-translate-y-1 hover:shadow-xl">
      <div className="relative aspect-[4/3] overflow-hidden bg-sand-100">
        <img
          src={dish.photo}
          alt={dish.name}
          loading="lazy"
          className={`h-full w-full transition duration-500 group-hover:scale-105 ${dish.id.startsWith("ps-") ? "bg-white object-contain" : "object-cover"}`}
        />
        <span className="absolute right-3 top-3 rounded-full bg-white/95 px-3 py-1 text-sm font-semibold text-price shadow">
          ฿{dish.price}
        </span>
      </div>
      <div className="p-5">
        <h3 className="flex items-start gap-1.5 text-lg font-semibold leading-snug"><MenuText id={dish.id} field="name">{dish.name}</MenuText></h3>
        <p className="mt-1.5 line-clamp-2 text-sm text-ink-600"><MenuText id={dish.id} field="description">{dish.description}</MenuText></p>
      </div>
    </a>
  );
}
