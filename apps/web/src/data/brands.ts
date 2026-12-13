// One record per restaurant shown on this site. Sunset Kitchen is the fictional demo (default);
// Pink Salmon Beachhouse is a client preview shared with the restaurant's permission.
// Contact fields set to null are NOT confirmed yet: the UI shows "To be confirmed" instead of inventing them.
import { restaurant, photos } from "@/data/restaurant";

export type BrandId = "sunset" | "pink-salmon";

export type Brand = {
  id: BrandId;
  name: string;
  base: string; // URL prefix ("" for the demo)
  logo?: { light: string; alt: string }; // image logo (otherwise the text wordmark)
  nav: { href: string; label: string }[];
  bookHref: string;
  menuHref: string;
  address: string;
  mapQuery: string;
  phone: { label: string; href: string } | null;
  email: string | null;
  hoursConfirmed: boolean;
  tagline: string;
  footerNote: string;
  credits: string;
  chat: { name: string; avatar: string; greeting: string; starters: string[]; subtitle: string; confirm: string };
  strip: string[];
  themeColor: string;
};

export const SUNSET: Brand = {
  id: "sunset",
  name: "Sunset Kitchen",
  base: "",
  nav: [
    { href: "/", label: "Home" },
    { href: "/menu/", label: "Menu" },
    { href: "/about/", label: "About" },
    { href: "/gallery/", label: "Gallery" },
    { href: "/faq/", label: "FAQ" },
    { href: "/contact/", label: "Contact" },
  ],
  bookHref: "/book/",
  menuHref: "/menu/",
  address: restaurant.address,
  mapQuery: restaurant.address.replace(/\s*\(.*\)$/, ""),
  phone: { label: restaurant.phone, href: restaurant.phoneHref },
  email: restaurant.email,
  hoursConfirmed: true,
  tagline: restaurant.tagline,
  footerNote: "Sunset Kitchen is a fictional restaurant used as a product demo.",
  credits: "Photos: Unsplash · Website & AI assistant by Burma Digital",
  chat: {
    name: "Sunset Kitchen",
    avatar: "🌅",
    greeting: "Hi! 👋 I can answer questions about our menu and book a table for you — in any language. How can I help?",
    starters: ["Book a table", "Opening hours?", "Vegetarian dishes?", "มีเมนูอะไรแนะนำบ้าง"],
    subtitle: "● Online · replies instantly · any language",
    confirm: "✅ Confirm booking",
  },
  strip: ["Sunset sea view", "Morning-market seafood", "Vegetarian friendly", "Book 24/7 in any language"],
  themeColor: "#12404c",
};

export const PINK_SALMON: Brand = {
  id: "pink-salmon",
  name: "Pink Salmon Beachhouse",
  base: "/pink-salmon",
  logo: { light: "/photos/pink-salmon-logo-light.webp", alt: "Pink Salmon Beachhouse" },
  nav: [
    { href: "/pink-salmon/", label: "Home" },
    { href: "/pink-salmon/menu/", label: "Menu" },
    { href: "/pink-salmon/#spaces", label: "Spaces" },
    { href: "/pink-salmon/#events", label: "Events" },
    { href: "/pink-salmon/#visit", label: "Visit" },
  ],
  bookHref: "/pink-salmon/book/",
  menuHref: "/pink-salmon/menu/",
  address: "Jomtien Beach, Pattaya",
  mapQuery: "Pink Salmon Beach House Jomtien Pattaya",
  phone: null,
  email: null,
  hoursConfirmed: false,
  tagline: "Beachfront dining on Jomtien Beach",
  footerNote: "Website preview prepared for Pink Salmon Beachhouse. Menu and prices from the restaurant's printed menu; opening hours and contact details awaiting confirmation.",
  credits: "Photos: Pink Salmon Beachhouse · Website & AI assistant by Burma Digital",
  chat: {
    name: "Pink Salmon Beachhouse",
    avatar: "/photos/pink-salmon-mark.webp",
    greeting: "Hello and welcome to Pink Salmon Beachhouse 🌅 I can help you request a table, plan a party or find your way here — in any language.",
    starters: ["Book a table", "Plan an event", "Where are you?", "Sea-view tables?"],
    subtitle: "Guest concierge · any language",
    confirm: "✅ Send request",
  },
  strip: ["Seats on the sand", "Poolside deck", "Shaded terrace", "Air-con room"],
  themeColor: "#1b2c33",
};

export const BRANDS = { sunset: SUNSET, "pink-salmon": PINK_SALMON } as const;

export const brandFromPath = (path: string | null | undefined): Brand =>
  path && (path === "/pink-salmon" || path.startsWith("/pink-salmon/")) ? PINK_SALMON : SUNSET;

export { photos };
