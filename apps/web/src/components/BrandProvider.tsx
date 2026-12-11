"use client";
import { createContext, useContext, useEffect } from "react";
import { usePathname } from "next/navigation";
import { brandFromPath, SUNSET, type Brand } from "@/data/brands";

const BrandCtx = createContext<Brand>(SUNSET);

/** Picks the restaurant from the URL (/pink-salmon/* → Pink Salmon) and applies its colour tokens. */
export function BrandProvider({ children }: { children: React.ReactNode }) {
  const brand = brandFromPath(usePathname());
  useEffect(() => {
    const html = document.documentElement;
    if (brand.id === "sunset") delete html.dataset.brand;
    else html.dataset.brand = brand.id;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", brand.themeColor);
  }, [brand]);
  return <BrandCtx.Provider value={brand}>{children}</BrandCtx.Provider>;
}

export const useBrand = () => useContext(BrandCtx);
