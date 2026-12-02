// Customer taste memory — saved only on the customer's own device (localStorage), no login, no server.
// Learns from dishes they open, add to the cart and order, and the spice level they pick.
import { dishes, findItem, type Dish, type Opts } from "@/data/restaurant";

const KEY = "sk-taste";
type Taste = {
  views: Record<string, number>;
  adds: Record<string, number>;
  orders: Record<string, number>;
  spice: Record<string, number>; // spice level → times chosen
  sugar: Record<string, number>;
  visits: number;
  lastOrderAt?: string;
};
const empty = (): Taste => ({ views: {}, adds: {}, orders: {}, spice: {}, sugar: {}, visits: 0 });

export function readTaste(): Taste {
  try { return { ...empty(), ...JSON.parse(localStorage.getItem(KEY) || "{}") }; } catch { return empty(); }
}
function save(t: Taste) {
  try { localStorage.setItem(KEY, JSON.stringify(t)); window.dispatchEvent(new Event("sk-taste")); } catch { /* storage off */ }
}
const bump = (m: Record<string, number>, k: string, n = 1) => { m[k] = (m[k] || 0) + n; };

export function recordView(id: string) { const t = readTaste(); bump(t.views, id); save(t); }
export function recordAdd(id: string, qty: number, opts: Opts) {
  const t = readTaste();
  bump(t.adds, id, qty);
  if (opts.spice) bump(t.spice, opts.spice);
  if (opts.sugar) bump(t.sugar, opts.sugar);
  save(t);
}
export function recordOrder(items: { id: string; qty: number }[]) {
  const t = readTaste();
  for (const i of items) bump(t.orders, i.id, i.qty);
  t.visits += 1;
  t.lastOrderAt = new Date().toISOString();
  save(t);
}
export function clearTaste() { try { localStorage.removeItem(KEY); window.dispatchEvent(new Event("sk-taste")); } catch { /* ignore */ } }

const top = (m: Record<string, number>) => Object.entries(m).sort((a, b) => b[1] - a[1])[0]?.[0];
/** The spice level / sugar this guest usually picks (used as the default choice). */
export const usualSpice = () => top(readTaste().spice);
export const usualSugar = () => top(readTaste().sugar);

// What a dish "is", for matching tastes.
const PROTEINS = ["fish", "prawn", "squid", "chicken", "beef", "pork", "tofu"];
function traits(d: Dish): string[] {
  const text = `${d.name} ${d.line} ${d.keywords.join(" ")}`.toLowerCase();
  const t = [`cat:${d.category}`, ...d.tags.filter((x) => x !== "signature").map((x) => `tag:${x}`)];
  for (const p of PROTEINS) if (text.includes(p) || (p === "prawn" && text.includes("shrimp"))) t.push(`p:${p}`);
  return t;
}
const TRAIT_LABEL: Record<string, string> = {
  "p:fish": "fish", "p:prawn": "prawns", "p:squid": "squid", "p:chicken": "chicken", "p:beef": "beef", "p:pork": "pork", "p:tofu": "tofu",
  "tag:spicy": "spicy food", "tag:vegetarian": "vegetarian dishes",
  "cat:Seafood": "seafood", "cat:Desserts": "desserts",
};

export type TasteSummary = {
  hasHistory: boolean;
  orderAgain: Dish[];
  picks: { dish: Dish; reason: string }[];
  likes: string[]; // human words, e.g. ["seafood", "spicy food"]
  spice?: string;
};

export function tasteSummary(t = readTaste()): TasteSummary {
  // Weight every dish the guest interacted with; ordering counts most.
  const w: Record<string, number> = {};
  for (const d of dishes) w[d.id] = (t.orders[d.id] || 0) * 5 + (t.adds[d.id] || 0) * 2 + Math.min(t.views[d.id] || 0, 3);
  const engaged = dishes.filter((d) => w[d.id] > 0);
  // Only greet as a returning guest once they've added or ordered something (just looking isn't enough).
  const committed = Object.keys(t.adds).length + Object.keys(t.orders).length > 0;
  if (!engaged.length || !committed) return { hasHistory: false, orderAgain: [], picks: [], likes: [] };

  const traitW: Record<string, number> = {};
  for (const d of engaged) for (const tr of traits(d)) bump(traitW, tr, w[d.id]);
  const likesKeys = Object.entries(traitW).filter(([k]) => TRAIT_LABEL[k]).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([k]) => k);

  const orderAgain = dishes.filter((d) => (t.orders[d.id] || 0) + (t.adds[d.id] || 0) > 0)
    .sort((a, b) => (t.orders[b.id] || 0) * 3 + (t.adds[b.id] || 0) - ((t.orders[a.id] || 0) * 3 + (t.adds[a.id] || 0)))
    .slice(0, 4);

  // Recommend dishes they haven't tried that share their favourite traits.
  const tried = new Set(dishes.filter((d) => t.orders[d.id] || t.adds[d.id]).map((d) => d.id));
  const neverVeg = !Object.keys(t.orders).length ? false : engaged.every((d) => !d.tags.includes("vegetarian"));
  const picks = dishes
    .filter((d) => !tried.has(d.id) && d.category !== "Sides")
    .map((d) => {
      const tr = traits(d);
      const score = tr.reduce((s, x) => s + (traitW[x] || 0), 0) + (d.tags.includes("signature") ? 1 : 0) - (neverVeg && d.tags.includes("vegetarian") ? 2 : 0);
      const best = tr.filter((x) => TRAIT_LABEL[x]).sort((a, b) => (traitW[b] || 0) - (traitW[a] || 0))[0];
      return { dish: d, score, reason: best && traitW[best] ? `Because you like ${TRAIT_LABEL[best]}` : "Chef's favourite" };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 4);

  return { hasHistory: true, orderAgain, picks, likes: likesKeys.map((k) => TRAIT_LABEL[k]), spice: top(t.spice) };
}

/** Short, safe text for the chat assistant (names only from our own menu). */
export function tasteForChat(): string {
  const t = readTaste();
  const s = tasteSummary(t);
  if (!s.hasHistory) return "";
  const ordered = Object.entries(t.orders).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([id]) => findItem(id)?.name).filter(Boolean);
  return [
    ordered.length ? `ordered before: ${ordered.join(", ")}` : "",
    s.likes.length ? `likes: ${s.likes.join(", ")}` : "",
    s.spice ? `usual spice level: ${s.spice}` : "",
  ].filter(Boolean).join("; ").slice(0, 300);
}
