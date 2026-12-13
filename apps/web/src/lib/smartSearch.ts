import { dishes, type Dish } from "@/data/restaurant";

// Which menu to search (the demo or a client preview). Set by the search overlay.
let MENU: Dish[] = dishes;
export const setSearchMenu = (list: Dish[]) => { MENU = list; };

// Same meaning, either direction (English + Thai).
const EQUIVALENT: string[][] = [
  ["fish", "ปลา", "salmon", "seabass", "sea bass", "barramundi"],
  ["prawn", "prawns", "shrimp", "shrimps", "กุ้ง"],
  ["squid", "calamari", "หมึก"],
  ["chicken", "ไก่"],
  ["beef", "เนื้อ"],
  ["pork", "moo", "หมู"],
  ["vegetarian", "vegan", "veggie", "veg", "jay", "เจ", "มังสวิรัติ"],
  ["spicy", "hot", "เผ็ด"],
  ["noodle", "noodles", "เส้น", "ก๋วยเตี๋ยว"],
  ["rice", "ข้าว"],
  ["steamed", "steam", "plain", "white", "ข้าวสวย"],
  ["sticky", "glutinous", "ข้าวเหนียว"],
  ["curry", "curries", "แกง"],
  ["soup", "ต้ม"],
  ["dessert", "desserts", "ของหวาน", "ice cream", "ไอติม"],
  ["fried", "crispy", "ทอด"],
  ["grilled", "bbq", "ย่าง", "เผา"],
  ["kids", "child", "children", "เด็ก"],
  ["side", "sides"],
];
// Umbrella words: the word on the left also finds everything on the right (not the reverse).
const UMBRELLA: Record<string, string[]> = {
  seafood: ["fish", "prawn", "shrimp", "squid", "ปลา", "กุ้ง", "หมึก", "salmon", "seabass"],
  "ทะเล": ["fish", "prawn", "shrimp", "squid", "ปลา", "กุ้ง", "หมึก"],
  "อาหารทะเล": ["fish", "prawn", "shrimp", "squid", "ปลา", "กุ้ง", "หมึก"],
  meat: ["chicken", "beef", "pork", "ไก่", "เนื้อ", "หมู"],
};
// Food words a customer might list ("rice, fish, beef, pork"). Used to split lists and to say what we don't serve.
const FOOD_WORDS = new Set([
  ...EQUIVALENT.filter((g) => !["steamed", "sticky", "spicy", "fried", "grilled", "kids", "side"].includes(g[0])).flat(),
  ...Object.keys(UMBRELLA),
  "lamb", "duck", "crab", "lobster", "oyster", "mussel", "mussels", "clam", "clams", "octopus", "tuna", "egg", "eggs", "tofu", "salad", "pasta", "pizza", "burger", "steak", "sushi", "bread", "fries", "mango", "coconut", "papaya", "goat", "turkey", "vegetables", "veggies",
]);
const EMOJI: Record<string, string> = {
  fish: "🐟", seafood: "🦐", prawn: "🦐", shrimp: "🦐", squid: "🦑", rice: "🍚", beef: "🥩", pork: "🐷", chicken: "🐔",
  noodle: "🍜", noodles: "🍜", curry: "🍛", soup: "🍲", dessert: "🍨", vegetarian: "🥬", vegan: "🥬", spicy: "🌶️", meat: "🍖", tofu: "🥬",
};
const STOPWORDS = new Set(["a", "an", "the", "and", "or", "with", "some", "any", "dish", "dishes", "food", "please", "i", "want", "like", "something", "anything", "good", "recommend", "best", "for", "me", "to", "eat", "have", "you", "do", "can", "what", "is", "are", "there", "menu", "your", "got", "serve"]);

const norm = (s: string) => s.toLowerCase().normalize("NFKC");
const haystack = (d: Dish) => norm([d.name, d.description, d.category, ...d.tags, ...d.keywords].join(" "));

function expand(term: string): string[] {
  const out = new Set([term]);
  for (const group of EQUIVALENT) if (group.some((w) => w === term || (term.length > 3 && w.startsWith(term)))) group.forEach((w) => out.add(w));
  (UMBRELLA[term] || []).forEach((w) => out.add(w));
  return [...out];
}

/** Meaning-aware search for one idea ("fish", "steamed rice", "curry no peanuts", "not spicy"). Best matches first. */
export function smartSearch(query: string): Dish[] {
  let q = norm(query).trim();
  if (!q) return [];

  const excludeAllergens: string[] = [];
  let excludeSpicy = false;
  q = q.replace(/\b(no|without|not)\s+(spicy|hot)\b|\bmild\b|ไม่เผ็ด/g, () => { excludeSpicy = true; return " "; });
  q = q.replace(/\b(?:no|without|free of|allergic to)\s+([a-z]+)/g, (_, w: string) => {
    excludeAllergens.push(w.replace(/s$/, "").replace(/^nut$/, "peanut"));
    return " ";
  });

  const terms = q.split(/[\s,?!.]+/).filter((t) => t.length > 1 && !STOPWORDS.has(t));
  const phrase = terms.join(" ");
  const scored = MENU
    .filter((d) => !(excludeSpicy && d.tags.includes("spicy")))
    .filter((d) => !excludeAllergens.some((a) => d.allergens.some((x) => x.includes(a)) || (a === "seafood" && d.category === "Seafood")))
    .map((d) => {
      const h = haystack(d);
      let score = 0, hits = 0;
      if (terms.length > 1 && (norm(d.name).includes(phrase) || d.keywords.some((k) => norm(k) === phrase))) score += 20; // exact "sticky rice"
      for (const t of terms) {
        const variants = expand(t);
        if (variants.includes("spicy")) { if (d.tags.includes("spicy")) { score += 3; hits++; } continue; }
        if (norm(d.name).includes(t)) { score += 5; hits++; }
        else if (variants.some((v) => h.includes(v))) { score += 2; hits++; }
      }
      if (terms.length > 1 && hits === terms.length) score += 4; // matches every word
      if (!terms.length) score = 1; // query was only filters, e.g. "not spicy"
      return { d, score, all: hits === terms.length };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score);
  // "sticky rice" → only dishes matching every word, if there are any (not every rice dish).
  const strict = terms.length > 1 ? scored.filter((x) => x.all) : [];
  return (strict.length ? strict : scored).map((x) => x.d);
}

export type SearchGroup = { term: string; label: string; dishes: Dish[] };
export type SearchResult = { groups: SearchGroup[]; missing: string[]; flat: Dish[] };

/** Splits lists like "rice, fish, beef, pork" into one group per food, and reports foods we don't serve. */
export function searchGrouped(query: string): SearchResult {
  const q = norm(query).trim();
  let parts = q.split(/\s*(?:,|،|、|\/|&|\+|\band\b|\bor\b|และ|หรือ)\s*/).map((p) => p.trim()).filter(Boolean);
  if (parts.length === 1) {
    const words = q.split(/\s+/).filter((w) => !STOPWORDS.has(w));
    if (words.length > 1 && words.every((w) => FOOD_WORDS.has(w))) parts = words; // "rice fish beef pork"
  }
  if (parts.length <= 1) return { groups: [], missing: [], flat: smartSearch(q) };

  const groups: SearchGroup[] = [];
  const missing: string[] = [];
  for (const p of parts) {
    const found = smartSearch(p);
    const key = p.split(" ").pop() || p;
    if (found.length) groups.push({ term: p, label: `${EMOJI[key] || "🍽️"} ${p.charAt(0).toUpperCase()}${p.slice(1)}`, dishes: found });
    else missing.push(p);
  }
  const seen = new Set<string>();
  const flat = groups.flatMap((g) => g.dishes).filter((d) => (seen.has(d.id) ? false : (seen.add(d.id), true)));
  return { groups, missing, flat };
}
