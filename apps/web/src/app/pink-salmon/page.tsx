import type { Metadata } from "next";
import { HomeView } from "@/components/HomeView";

// Private preview for Pink Salmon Beachhouse (shared with their permission). Kept out of search engines.
export const metadata: Metadata = {
  title: { absolute: "Pink Salmon Beachhouse — website preview" },
  description: "Website preview for Pink Salmon Beachhouse, Jomtien: sunset seating, events and an AI assistant for bookings.",
  openGraph: {
    title: "Pink Salmon Beachhouse — website preview",
    description: "Website preview with an AI booking assistant, prepared by Burma Digital.",
    siteName: "Burma Digital",
    images: [{ url: "/og-pink-salmon.jpg", width: 1200, height: 630, alt: "Pink Salmon Beachhouse at sunset" }],
  },
  robots: { index: false, follow: false },
};

// Structured data with confirmed facts only (no phone, hours or prices until the restaurant confirms them).
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "Pink Salmon Beachhouse",
  url: "https://demo.burmadigital.com/pink-salmon/",
  image: "https://demo.burmadigital.com/og-pink-salmon.jpg",
  logo: "https://demo.burmadigital.com/photos/pink-salmon-logo.webp",
  address: { "@type": "PostalAddress", addressLocality: "Jomtien Beach, Pattaya", addressCountry: "TH" },
  hasMenu: "https://demo.burmadigital.com/pink-salmon/menu/",
};

export default function PinkSalmonPreview() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <HomeView variant="pink-salmon" />
    </>
  );
}
