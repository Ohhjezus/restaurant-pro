import type { Metadata } from "next";
import { ComingSoon } from "@/components/ComingSoon";

export const metadata: Metadata = { title: "Our story" };

export default function Page() {
  return <ComingSoon title="Our story" text="How Sunset Kitchen started on Jomtien Beach." />;
}
