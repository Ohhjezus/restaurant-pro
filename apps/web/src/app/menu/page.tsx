import type { Metadata } from "next";
import { ComingSoon } from "@/components/ComingSoon";

export const metadata: Metadata = { title: "Menu" };

export default function Page() {
  return <ComingSoon title="Menu" text="Our full menu with vegetarian and allergen filters." />;
}
