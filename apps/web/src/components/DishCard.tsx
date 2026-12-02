/* eslint-disable @next/next/no-img-element */
import type { Dish } from "@/data/restaurant";
import { MenuText, T } from "@/i18n";
import { ContainsLabel } from "@/components/ContainsLabel";

const tagStyle: Record<string, string> = {
  vegetarian: "bg-leaf-100 text-leaf-600 dark:text-[#8fd6a5]",
  spicy: "bg-orange-100 text-sun-600 dark:bg-sun-600/20 dark:text-sun-300",
  signature: "bg-sea-100 text-sea-900 dark:text-[#9fd3dd]",
};

export function DishCard({ dish }: { dish: Dish }) {
  return (
    <a href={`/menu/?dish=${dish.id}`} className="group block overflow-hidden rounded-3xl bg-card shadow-sm ring-1 ring-sand-200 transition hover:-translate-y-1 hover:shadow-xl">
      <div className="relative aspect-[4/3] overflow-hidden bg-sand-100">
        <img
          src={dish.photo}
          alt={dish.name}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <span className="absolute right-3 top-3 rounded-full bg-white/95 px-3 py-1 text-sm font-semibold text-sun-600 shadow">
          ฿{dish.price}
        </span>
      </div>
      <div className="p-5">
        <h3 className="text-lg font-semibold leading-snug"><MenuText id={dish.id} field="name">{dish.name}</MenuText></h3>
        <p className="mt-1.5 text-sm text-ink-600"><MenuText id={dish.id} field="description">{dish.description}</MenuText></p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {dish.tags.map((t) => (
            <span key={t} className={`rounded-full px-2.5 py-1 text-xs font-medium capitalize ${tagStyle[t]}`}><T>{t}</T></span>
          ))}
          {dish.allergens.map((a) => (
            <span key={a} className="rounded-full bg-sand-100 px-2.5 py-1 text-xs text-ink-600"><ContainsLabel a={a} /></span>
          ))}
        </div>
      </div>
    </a>
  );
}
