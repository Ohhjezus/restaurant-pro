import type { Metadata } from "next";
import { ComingSoon } from "@/components/ComingSoon";

export const metadata: Metadata = { title: "Book a table" };

export default function Page() {
  return <ComingSoon title="Book a table" text="Book with our AI assistant or a quick form." />;
}
