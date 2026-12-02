"use client";

import { useT } from "@/i18n";

/** "contains shellfish" in the current language. */
export function ContainsLabel({ a }: { a: string }) {
  const t = useT();
  return <>{t("contains {a}", { a: t(a) })}</>;
}
