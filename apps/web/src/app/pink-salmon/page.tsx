import type { Metadata } from "next";
import { HomeView } from "@/components/HomeView";

// Private preview for Pink Salmon Beachhouse (shared with their permission). Kept out of search engines.
export const metadata: Metadata = {
  title: "Pink Salmon Beachhouse — website preview",
  robots: { index: false, follow: false },
};

export default function PinkSalmonPreview() {
  return <HomeView variant="pink-salmon" />;
}
