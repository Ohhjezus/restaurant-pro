import type { Metadata } from "next";
import { MenuView } from "@/components/MenuView";
import { PINK_SALMON } from "@/data/brands";

export const metadata: Metadata = {
  title: { absolute: "Menu (sample) · Pink Salmon Beachhouse — website preview" },
  robots: { index: false, follow: false },
};

export default function PinkSalmonMenu() {
  return <MenuView brand={PINK_SALMON} />;
}
