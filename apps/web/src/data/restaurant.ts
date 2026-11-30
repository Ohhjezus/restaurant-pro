// Demo restaurant data. "Sunset Kitchen Jomtien" is fictional.
// Week 2: this moves to the D1 database and is edited from the owner dashboard.

export type Dish = {
  id: string;
  name: string;
  description: string;
  price: number; // THB
  category: "Starters" | "Mains" | "Seafood" | "Vegetarian" | "Desserts";
  tags: ("vegetarian" | "spicy" | "signature")[];
  allergens: string[];
  art: [string, string]; // gradient colours until real photos are added
  emoji: string;
};

export const restaurant = {
  name: "Sunset Kitchen",
  fullName: "Sunset Kitchen Jomtien",
  tagline: "Thai & international food by Jomtien Beach",
  address: "Jomtien Beach Road, Pattaya (demo address)",
  phone: "+66 00 000 0000",
  phoneHref: "tel:+66000000000",
  hours: [
    { day: "Monday", open: null, close: null },
    { day: "Tuesday", open: "11:00", close: "23:00" },
    { day: "Wednesday", open: "11:00", close: "23:00" },
    { day: "Thursday", open: "11:00", close: "23:00" },
    { day: "Friday", open: "11:00", close: "23:30" },
    { day: "Saturday", open: "11:00", close: "23:30" },
    { day: "Sunday", open: "11:00", close: "23:00" },
  ],
};

export const dishes: Dish[] = [
  { id: "tom-yum", name: "Tom Yum Goong", description: "Hot & sour prawn soup with lemongrass, galangal and lime.", price: 220, category: "Starters", tags: ["spicy", "signature"], allergens: ["shellfish"], art: ["#f59e5b", "#c2410c"], emoji: "🍲" },
  { id: "pad-thai", name: "Pad Thai with Prawns", description: "Wok-fried rice noodles, tamarind, egg and crushed peanuts.", price: 180, category: "Mains", tags: ["signature"], allergens: ["shellfish", "peanuts", "egg"], art: ["#fcd34d", "#d97706"], emoji: "🍜" },
  { id: "green-curry", name: "Green Curry Chicken", description: "Creamy coconut green curry with Thai basil and aubergine.", price: 190, category: "Mains", tags: ["spicy"], allergens: [], art: ["#86efac", "#15803d"], emoji: "🍛" },
  { id: "massaman", name: "Massaman Beef", description: "Slow-cooked beef in a mild, fragrant peanut curry.", price: 240, category: "Mains", tags: [], allergens: ["peanuts"], art: ["#fdba74", "#9a3412"], emoji: "🥘" },
  { id: "seabass", name: "Grilled Seabass with Lime", description: "Whole seabass, garlic, chilli and lime dressing.", price: 390, category: "Seafood", tags: ["signature"], allergens: ["fish"], art: ["#7dd3fc", "#0e7490"], emoji: "🐟" },
  { id: "spring-rolls", name: "Vegetable Spring Rolls", description: "Crispy rolls with glass noodles and sweet chilli sauce.", price: 120, category: "Vegetarian", tags: ["vegetarian"], allergens: ["gluten"], art: ["#bef264", "#4d7c0f"], emoji: "🥟" },
  { id: "tofu-krapow", name: "Tofu Pad Krapow", description: "Holy basil stir-fry with tofu, chilli and jasmine rice.", price: 160, category: "Vegetarian", tags: ["vegetarian", "spicy"], allergens: ["soy"], art: ["#a3e635", "#3f6212"], emoji: "🌿" },
  { id: "mango", name: "Mango Sticky Rice", description: "Sweet coconut sticky rice with ripe Thai mango.", price: 140, category: "Desserts", tags: ["vegetarian", "signature"], allergens: [], art: ["#fde68a", "#f59e0b"], emoji: "🥭" },
];
