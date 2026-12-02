"use client";

import { useT } from "@/i18n";

/** "Tue – Thu" / "Sunday" in the current language. */
export function HoursDays({ days }: { days: string }) {
  const t = useT();
  return <>{days.split(" – ").map((d) => t(d)).join(" – ")}</>;
}
