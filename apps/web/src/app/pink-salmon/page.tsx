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

export default function PinkSalmonPreview() {
  return <HomeView variant="pink-salmon" />;
}
