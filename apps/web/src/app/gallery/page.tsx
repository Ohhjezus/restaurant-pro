import type { Metadata } from "next";
import { ComingSoon } from "@/components/ComingSoon";

export const metadata: Metadata = { title: "Gallery" };

export default function Page() {
  return <ComingSoon title="Gallery" text="Food, sunsets and the people who make it." />;
}
