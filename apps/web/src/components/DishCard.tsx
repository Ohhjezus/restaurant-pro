import type { Dish } from "@/data/restaurant";

const tagStyle: Record<string, string> = {
  vegetarian: "bg-leaf-100 text-leaf-600",
  spicy: "bg-orange-100 text-sun-600",
  signature: "bg-sea-100 text-sea-900",
};

export function DishCard({ dish }: { dish: Dish }) {
  return (
    <article className="group overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-sand-200 transition hover:-translate-y-1 hover:shadow-lg">
      <div
        className="dish-art flex h-44 items-center justify-center text-6xl transition group-hover:scale-[1.02]"
        style={{ "--from": dish.art[0], "--to": dish.art[1] } as React.CSSProperties}
        aria-hidden
      >
        {dish.emoji}
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-semibold leading-snug">{dish.name}</h3>
          <span className="whitespace-nowrap font-semibold text-sun-600">฿{dish.price}</span>
        </div>
        <p className="mt-2 text-sm text-ink-600">{dish.description}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {dish.tags.map((t) => (
            <span key={t} className={`rounded-full px-2.5 py-1 text-xs font-medium capitalize ${tagStyle[t]}`}>{t}</span>
          ))}
          {dish.allergens.map((a) => (
            <span key={a} className="rounded-full bg-sand-100 px-2.5 py-1 text-xs text-ink-600">contains {a}</span>
          ))}
        </div>
      </div>
    </article>
  );
}
