import type { Metadata } from "next";
import { BookView } from "@/components/BookView";

export const metadata: Metadata = { title: "Book a table" };

export default function BookPage() {
  return <BookView />;
}
