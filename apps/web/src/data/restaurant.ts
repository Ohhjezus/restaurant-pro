// Demo restaurant data. "Sunset Kitchen Jomtien" is fictional.
// Shared by the website (src/) and the AI assistant (worker/).
// Photos: Unsplash (free to use under the Unsplash License).

export type Dish = {
  id: string;
  name: string;
  description: string;
  price: number; // THB
  category: "Starters" | "Mains" | "Seafood" | "Vegetarian" | "Desserts";
  tags: ("vegetarian" | "spicy" | "signature")[];
  allergens: string[];
  photo: string;
};

export const img = (id: string, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;

export const photos = {
  hero: img("1664403421901-1ef422325c7a", 2000), // deck tables overlooking the ocean
  sunset: img("1790704982136-ecaa9a5e7cc4", 1600), // palms at sunset
  spread: img("1763647818427-326fa8e6699f", 1600), // spread of Thai dishes
  chef: img("1785482462820-da99afaca580", 1200), // cook stirring curry
  oceanTable: img("1740403060407-93b5a8f70b9a", 1200), // table by the sea
  beachDining: img("1723824535054-3378c409f992", 1200), // people dining by the ocean
};

export const restaurant = {
  name: "Sunset Kitchen",
  fullName: "Sunset Kitchen Jomtien",
  tagline: "Thai & international food by Jomtien Beach",
  address: "Jomtien Beach Road, Pattaya (demo address)",
  phone: "+66 00 000 0000",
  phoneHref: "tel:+66000000000",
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
  { id: "tom-yum", name: "Tom Yum Goong", description: "Hot & sour prawn soup with lemongrass, galangal and lime.", price: 220, category: "Starters", tags: ["spicy", "signature"], allergens: ["shellfish"], photo: img("1777828827870-92e3069424bd", 900) },
  { id: "pad-thai", name: "Pad Thai with Prawns", description: "Wok-fried rice noodles, tamarind, egg and crushed peanuts.", price: 180, category: "Mains", tags: ["signature"], allergens: ["shellfish", "peanuts", "egg"], photo: img("1783196736270-d08d63485303", 900) },
  { id: "green-curry", name: "Green Curry Chicken", description: "Creamy coconut green curry with Thai basil and aubergine.", price: 190, category: "Mains", tags: ["spicy"], allergens: [], photo: img("1788016487976-83c66e2d602c", 900) },
  { id: "massaman", name: "Massaman Beef", description: "Slow-cooked beef in a mild, fragrant peanut curry.", price: 240, category: "Mains", tags: [], allergens: ["peanuts"], photo: img("1788016487976-26b8b15f0311", 900) },
  { id: "seabass", name: "Grilled Seabass with Lime", description: "Whole seabass on banana leaf, garlic, chilli and lime dressing.", price: 390, category: "Seafood", tags: ["signature"], allergens: ["fish"], photo: img("1718942899999-b3da4177ee2a", 900) },
  { id: "spring-rolls", name: "Vegetable Spring Rolls", description: "Crispy rolls with glass noodles and sweet chilli sauce.", price: 120, category: "Vegetarian", tags: ["vegetarian"], allergens: ["gluten"], photo: img("1787273670681-b1886c2807a3", 900) },
  { id: "tofu-krapow", name: "Tofu Pad Krapow", description: "Holy basil stir-fry with tofu, chilli, jasmine rice and fried egg.", price: 160, category: "Vegetarian", tags: ["vegetarian", "spicy"], allergens: ["soy", "egg"], photo: img("1627308595186-e6bb36712645", 900) },
  { id: "mango", name: "Mango Sticky Rice", description: "Sweet coconut sticky rice with ripe Thai mango.", price: 140, category: "Desserts", tags: ["vegetarian", "signature"], allergens: [], photo: img("1705234384751-84081009588e", 900) },
];
