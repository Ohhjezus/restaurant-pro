import type { Metadata } from "next";
import { BookView } from "@/components/BookView";
import { PINK_SALMON } from "@/data/brands";

export const metadata: Metadata = {
  title: { absolute: "Table requests · Pink Salmon Beachhouse — website preview" },
  robots: { index: false, follow: false },
};

export default function PinkSalmonBook() {
  return <BookView brand={PINK_SALMON} />;
}
