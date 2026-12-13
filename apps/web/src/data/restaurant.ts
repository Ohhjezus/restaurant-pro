// Demo restaurant data. "Sunset Kitchen Jomtien" is fictional.
// Shared by the website (src/) and the AI assistant (worker/).
// Photos: Unsplash (free to use under the Unsplash License).

import { psDishes, psDrinks } from "./pinkMenu";

export type Dish = {
  id: string;
  name: string;
  description: string;
  price: number; // THB
  category: string; // demo: Starters | Mains | Seafood | Vegetarian | Sides | Desserts
  tags: ("vegetarian" | "spicy" | "signature")[];
  allergens: string[];
  line: string; // short ingredient line for the list menu, " · " separated
  keywords: string[]; // extra words for smart search (ingredients, styles, Thai names)
  photo: string;
};

export const img = (id: string, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;

export const photos = {
  hero: img("1664403421901-1ef422325c7a", 2000), // deck tables overlooking the ocean
  sunset: img("1790704982136-ecaa9a5e7cc4", 1600), // palms at sunset
  spread: img("1763647818427-326fa8e6699f", 1600), // spread of Thai dishes
  chef: img("1794930527334-084512d21411", 1200), // cook stir-frying in a flaming wok
  oceanTable: img("1740403060407-93b5a8f70b9a", 1200), // table by the sea
  seaTable: "/photos/table-by-the-sea.jpg", // Si Thu's own sunset photo (reservation block)
  beachDining: img("1723824535054-3378c409f992", 1200), // people dining by the ocean
  // Gallery extras
  lanterns: img("1787295009552-5ce45d497956", 1200), // beachside restaurant with lanterns at night
  beachSunset: img("1634372209936-96b8cc884324", 1200), // restaurant on the beach at sunset
  wokFire: img("1785011070032-a15b0fbfbb26", 1200), // cooking with flames in a wok
};

export const restaurant = {
  name: "Sunset Kitchen",
  fullName: "Sunset Kitchen Jomtien",
  tagline: "Thai & international food by Jomtien Beach",
  address: "Jomtien Beach Road, Pattaya (demo address)",
  phone: "+66 00 000 0000",
  phoneHref: "tel:+66000000000",
  email: "hello@sunsetkitchen.example", // demo address (example domain)
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Jomtien+Beach+Road+Pattaya",
  // Chat channels. Leave empty until the restaurant's accounts are connected:
  // while empty, the buttons open the website chat instead.
  lineUrl: "", // e.g. "https://line.me/R/ti/p/@sunsetkitchen"
  messengerUrl: "", // e.g. "https://m.me/sunsetkitchen"
  mapsEmbed: "https://www.google.com/maps?q=Jomtien+Beach+Road,+Pattaya&z=15&output=embed",
  // 0 = Sunday ... 6 = Saturday, in Bangkok time
  hours: [
    { day: "Sunday", dow: 0, open: "11:00", close: "23:00" },
    { day: "Monday", dow: 1, open: null, close: null },
    { day: "Tuesday", dow: 2, open: "11:00", close: "23:00" },
    { day: "Wednesday", dow: 3, open: "11:00", close: "23:00" },
    { day: "Thursday", dow: 4, open: "11:00", close: "23:00" },
    { day: "Friday", dow: 5, open: "11:00", close: "23:30" },
    { day: "Saturday", dow: 6, open: "11:00", close: "23:30" },
  ] as { day: string; dow: number; open: string | null; close: string | null }[],
  lastBookingBeforeCloseMin: 60,
  maxOnlineGuests: 12,
  extras: [
    "Sea-view tables can be requested but are not guaranteed.",
    "Free parking behind the restaurant.",
    "Kids menu available.",
    "Card and QR payment accepted.",
  ],
};

export const dishes: Dish[] = [
  // Starters
  { id: "tom-yum", name: "Tom Yum Goong", description: "Hot & sour prawn soup with lemongrass, galangal and lime.", price: 220, category: "Starters", tags: ["spicy", "signature"], allergens: ["shellfish"], line: "river prawns · lemongrass · galangal · kaffir lime · chilli", keywords: ["soup", "prawn", "shrimp", "seafood", "sour", "ต้มยำกุ้ง", "ต้มยำ", "กุ้ง"], photo: img("1777828827870-92e3069424bd", 900) },
  { id: "satay", name: "Chicken Satay", description: "Grilled chicken skewers with peanut sauce and cucumber relish.", price: 160, category: "Starters", tags: [], allergens: ["peanuts"], line: "turmeric chicken · peanut sauce · cucumber relish", keywords: ["chicken", "skewer", "grilled", "bbq", "meat", "kids", "สะเต๊ะ", "ไก่"], photo: img("1772855386828-a18ff9a12584", 900) },
  { id: "spring-rolls", name: "Vegetable Spring Rolls", description: "Crispy rolls with glass noodles and sweet chilli sauce.", price: 120, category: "Vegetarian", tags: ["vegetarian"], allergens: ["gluten"], line: "glass noodles · cabbage · carrot · sweet chilli", keywords: ["vegan", "veggie", "fried", "crispy", "snack", "starter", "ปอเปี๊ยะ", "มังสวิรัติ", "เจ"], photo: img("1787273670681-b1886c2807a3", 900) },
  { id: "moo-ping", name: "Grilled Pork Skewers (Moo Ping)", description: "Sweet-savoury marinated pork skewers with spicy jaew dipping sauce.", price: 150, category: "Starters", tags: [], allergens: ["soy"], line: "coconut-marinated pork · sticky rice glaze · jaew", keywords: ["pork", "moo", "skewer", "grilled", "bbq", "meat", "street food", "หมูปิ้ง", "หมู"], photo: img("1742646803102-49ee2e9a74ec", 900) },
  // Mains
  { id: "pork-krapow", name: "Pad Krapow Moo", description: "Minced pork stir-fried with holy basil and chilli, jasmine rice and a crispy fried egg.", price: 170, category: "Mains", tags: ["spicy"], allergens: ["egg", "soy"], line: "minced pork · holy basil · chilli · crispy fried egg", keywords: ["pork", "moo", "basil", "rice", "stir fry", "fried egg", "กะเพราหมู", "กะเพรา", "หมู"], photo: img("1707897634981-39bcfe435268", 900) },
  { id: "pad-thai", name: "Pad Thai with Prawns", description: "Wok-fried rice noodles, tamarind, egg and crushed peanuts.", price: 180, category: "Mains", tags: ["signature"], allergens: ["shellfish", "peanuts", "egg"], line: "rice noodles · tamarind · egg · tofu · crushed peanuts", keywords: ["noodle", "noodles", "prawn", "shrimp", "stir fry", "ผัดไทย", "กุ้ง", "เส้น"], photo: img("1783196736270-d08d63485303", 900) },
  { id: "green-curry", name: "Green Curry Chicken", description: "Creamy coconut green curry with Thai basil and aubergine.", price: 190, category: "Mains", tags: ["spicy"], allergens: [], line: "coconut milk · thai basil · aubergine · chilli", keywords: ["curry", "chicken", "coconut", "rice", "แกงเขียวหวาน", "แกง", "ไก่"], photo: img("1788016487976-83c66e2d602c", 900) },
  { id: "massaman", name: "Massaman Beef", description: "Slow-cooked beef in a mild, fragrant peanut curry.", price: 240, category: "Mains", tags: [], allergens: ["peanuts"], line: "slow-cooked beef · potato · roasted peanuts · cinnamon", keywords: ["curry", "beef", "meat", "mild", "not spicy", "มัสมั่น", "แกง", "เนื้อ"], photo: img("1788016487976-26b8b15f0311", 900) },
  { id: "shrimp-fried-rice", name: "Shrimp Fried Rice", description: "Jasmine rice wok-fried with prawns, egg and spring onion, served with lime.", price: 170, category: "Mains", tags: [], allergens: ["shellfish", "egg"], line: "jasmine rice · prawns · egg · spring onion · lime", keywords: ["rice", "prawn", "shrimp", "mild", "kids", "khao pad", "ข้าวผัดกุ้ง", "ข้าวผัด", "กุ้ง"], photo: img("1789615731032-138a45510ce4", 900) },
  { id: "fish-chips", name: "Fish & Chips", description: "Beer-battered white fish with fries and tartare sauce.", price: 290, category: "Mains", tags: [], allergens: ["fish", "gluten", "egg"], line: "beer batter · fries · tartare sauce · lemon", keywords: ["fish", "fried", "fries", "chips", "western", "international", "kids", "mild", "ปลา"], photo: img("1772372043852-4a33ae5c8987", 900) },
  { id: "tofu-krapow", name: "Tofu Pad Krapow", description: "Holy basil stir-fry with tofu, chilli, jasmine rice and fried egg.", price: 160, category: "Vegetarian", tags: ["vegetarian", "spicy"], allergens: ["soy", "egg"], line: "crispy tofu · holy basil · chilli · fried egg", keywords: ["tofu", "basil", "rice", "veggie", "stir fry", "กะเพรา", "เต้าหู้", "มังสวิรัติ"], photo: img("1785031765104-9af3d84fd3ff", 900) },
  // Seafood
  { id: "seabass", name: "Grilled Seabass with Lime", description: "Whole seabass on banana leaf, garlic, chilli and lime dressing.", price: 390, category: "Seafood", tags: ["signature"], allergens: ["fish"], line: "whole seabass · banana leaf · garlic · chilli-lime dressing", keywords: ["fish", "whole fish", "grilled", "sea bass", "barramundi", "ปลากะพง", "ปลา"], photo: img("1718942899999-b3da4177ee2a", 900) },
  { id: "salmon", name: "Seared Salmon with Lime", description: "Salmon steak with chilli-garlic lime dressing and jasmine rice.", price: 420, category: "Seafood", tags: [], allergens: ["fish"], line: "seared salmon · chilli-garlic lime · jasmine rice", keywords: ["fish", "salmon", "grilled", "healthy", "ปลาแซลมอน", "แซลมอน", "ปลา"], photo: img("1788240145923-e99729607216", 900) },
  { id: "garlic-fish", name: "Crispy Garlic Fish", description: "Fried white fish fillet with golden garlic and black pepper.", price: 280, category: "Seafood", tags: [], allergens: ["fish"], line: "white fish fillet · golden garlic · black pepper", keywords: ["fish", "fried", "crispy", "garlic", "pla tod kratiem", "ปลาทอดกระเทียม", "ปลา"], photo: img("1673436977947-0787164a9abc", 900) },
  { id: "squid", name: "Grilled Squid", description: "Charcoal-grilled squid with spicy seafood dipping sauce.", price: 260, category: "Seafood", tags: ["spicy"], allergens: ["molluscs"], line: "charcoal squid · nam jim seafood sauce", keywords: ["squid", "calamari", "seafood", "grilled", "bbq", "หมึก"], photo: img("1565878026031-b79b3c9baf01", 900) },
  // Sides
  { id: "steamed-rice", name: "Steamed Jasmine Rice", description: "Fluffy Thai hom mali rice, freshly steamed.", price: 40, category: "Sides", tags: ["vegetarian"], allergens: [], line: "thai hom mali jasmine rice", keywords: ["rice", "steamed rice", "steam rice", "plain rice", "white rice", "jasmine", "side", "ข้าวสวย", "ข้าว"], photo: img("1536304993881-ff6e9eefa2a6", 900) },
  { id: "sticky-rice", name: "Sticky Rice", description: "Northeastern-style glutinous rice, steamed in a bamboo basket.", price: 40, category: "Sides", tags: ["vegetarian"], allergens: [], line: "glutinous rice · bamboo basket", keywords: ["rice", "sticky rice", "glutinous", "khao niao", "isaan", "side", "ข้าวเหนียว", "ข้าว"], photo: img("1686820740687-426a7b9b2043", 900) },
  // Desserts
  { id: "mango", name: "Mango Sticky Rice", description: "Sweet coconut sticky rice with ripe Thai mango.", price: 140, category: "Desserts", tags: ["vegetarian", "signature"], allergens: [], line: "nam dok mai mango · coconut sticky rice · mung beans", keywords: ["dessert", "sweet", "mango", "coconut", "ข้าวเหนียวมะม่วง", "ของหวาน"], photo: img("1705234384751-84081009588e", 900) },
  { id: "coconut-ice-cream", name: "Coconut Ice Cream", description: "Creamy coconut ice cream served in a young coconut shell.", price: 110, category: "Desserts", tags: ["vegetarian"], allergens: [], line: "coconut ice cream · young coconut · toasted coconut flakes", keywords: ["dessert", "ice cream", "sweet", "cold", "coconut", "kids", "ไอศกรีมกะทิ", "ไอติม", "ของหวาน"], photo: img("1761315631319-984218582751", 900) },
];

// Drinks — list only (ordered at the table). Demo menu.
export type Drink = { id: string; name: string; line: string; price: number; section: string; tags?: ("signature" | "alcohol-free")[] };
export const drinks: Drink[] = [
  { id: "jomtien-sunset", name: "Jomtien Sunset", line: "white rum · passion fruit · lime · chilli salt rim", price: 260, section: "Signature cocktails", tags: ["signature"] },
  { id: "lemongrass-mojito", name: "Lemongrass Mojito", line: "rum · lemongrass · mint · lime · soda", price: 240, section: "Signature cocktails" },
  { id: "thai-basil-smash", name: "Thai Basil Smash", line: "gin · thai basil · lemon · palm sugar", price: 250, section: "Signature cocktails" },
  { id: "mango-tango-margarita", name: "Mango Tango Margarita", line: "tequila · ripe mango · lime · triple sec", price: 260, section: "Signature cocktails" },
  { id: "thai-iced-tea", name: "Thai Iced Tea", line: "cha thai · condensed milk · crushed ice", price: 90, section: "No alcohol", tags: ["alcohol-free"] },
  { id: "young-coconut", name: "Young Coconut", line: "served chilled in the shell", price: 100, section: "No alcohol", tags: ["alcohol-free"] },
  { id: "mango-smoothie", name: "Mango Smoothie", line: "nam dok mai mango · yoghurt · honey", price: 120, section: "No alcohol", tags: ["alcohol-free"] },
  { id: "butterfly-pea-lemonade", name: "Butterfly Pea Lemonade", line: "anchan flower · lime · soda — turns purple", price: 110, section: "No alcohol", tags: ["alcohol-free", "signature"] },
  { id: "singha-chang", name: "Singha / Chang", line: "thai lager · bottle 620 ml", price: 130, section: "Beer & wine" },
  { id: "house-white", name: "House White", line: "sauvignon blanc · glass", price: 220, section: "Beer & wine" },
  { id: "house-red", name: "House Red", line: "shiraz · glass", price: 220, section: "Beer & wine" },
];

// ───────── Order options (spice / sugar / ice) ─────────
export const SPICE_LEVELS = ["Not spicy", "Mild", "Medium", "Thai hot"] as const;
export const SUGAR_LEVELS = ["0%", "25%", "50%", "100%"] as const;
export const ICE_LEVELS = ["Normal ice", "Less ice", "No ice"] as const;
export type Opts = Record<string, string>;
export type OrderItem = { id: string; name: string; price: number; photo?: string; kind: "dish" | "drink"; spicy?: boolean };

export function findItem(id: string): OrderItem | undefined {
  const d = dishes.find((x) => x.id === id) || psDishes.find((x) => x.id === id);
  if (d) return { id: d.id, name: d.name, price: d.price, photo: d.photo, kind: "dish", spicy: d.tags.includes("spicy") };
  const k = drinks.find((x) => x.id === id) || psDrinks.find((x) => x.id === id);
  if (k) return { id: k.id, name: k.name, price: k.price, kind: "drink" };
  return undefined;
}

/** Which choices an item offers. Savoury dishes: spice level. Soft drinks: sugar + ice. */
export function optionsFor(id: string): { key: string; label: string; values: readonly string[]; def: string }[] {
  if (id.startsWith("ps-")) {
    // Pink Salmon: spice level only for dishes the menu calls spicy; sugar & ice only for fruit shakes.
    const pd = psDishes.find((x) => x.id === id);
    if (pd) return pd.tags.includes("spicy") ? [{ key: "spice", label: "Spice level", values: SPICE_LEVELS, def: "Medium" }] : [];
    const pk = psDrinks.find((x) => x.id === id);
    if (pk?.section === "Fruit shakes") return [
      { key: "sugar", label: "Sugar level", values: SUGAR_LEVELS, def: "50%" },
      { key: "ice", label: "Ice", values: ICE_LEVELS, def: "Normal ice" },
    ];
    return [];
  }
  const d = dishes.find((x) => x.id === id);
  if (d) return d.category === "Desserts" || d.category === "Sides" ? [] : [{ key: "spice", label: "Spice level", values: SPICE_LEVELS, def: d.tags.includes("spicy") ? "Medium" : "Not spicy" }];
  const k = drinks.find((x) => x.id === id);
  if (k?.section === "No alcohol" && k.id !== "young-coconut") return [
    { key: "sugar", label: "Sugar level", values: SUGAR_LEVELS, def: "50%" },
    { key: "ice", label: "Ice", values: ICE_LEVELS, def: "Normal ice" },
  ];
  return [];
}

/** Keeps only valid choices for this item (used by the browser and re-checked on the server). */
export function cleanOpts(id: string, opts: unknown): Opts {
  const out: Opts = {};
  const o = (opts && typeof opts === "object" ? opts : {}) as Record<string, unknown>;
  for (const f of optionsFor(id)) out[f.key] = typeof o[f.key] === "string" && f.values.includes(o[f.key] as string) ? (o[f.key] as string) : f.def;
  return out;
}
export const optsText = (opts: Opts) => Object.entries(opts).map(([k, v]) => (k === "sugar" ? `${v} sugar` : v)).join(" · ");
export const cartKey = (id: string, opts: Opts) => (Object.keys(opts).length ? `${id}|${Object.entries(opts).map(([k, v]) => `${k}=${v}`).join("&")}` : id);
export function parseKey(key: string): { id: string; opts: Opts } {
  const [id, rest] = key.split("|");
  const opts: Opts = {};
  if (rest) for (const pair of rest.split("&")) { const [k, v] = pair.split("="); if (k && v) opts[k] = v; }
  return { id, opts: cleanOpts(id, opts) };
}
