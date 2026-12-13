import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SiteFooter } from "@/components/SiteFooter";
import { ChatWidget } from "@/components/ChatWidget";
import { CartProvider } from "@/components/CartProvider";
import { CartDrawer } from "@/components/CartDrawer";
import { SearchOverlay } from "@/components/SearchOverlay";
import { LangProvider } from "@/i18n";
import { BrandProvider } from "@/components/BrandProvider";

export const metadata: Metadata = {
  title: { default: "Sunset Kitchen Jomtien — Thai food by the beach", template: "%s · Sunset Kitchen" },
  description: "Thai & international food on Jomtien Beach. Book a table 24/7 with our AI assistant, in your language.",
  metadataBase: new URL("https://demo.burmadigital.com"),
  openGraph: {
    type: "website",
    siteName: "Sunset Kitchen Jomtien (demo)",
    title: "Sunset Kitchen Jomtien — Thai food by the beach",
    description: "A demo restaurant website with an AI assistant that books tables and answers in any language. By Burma Digital.",
    images: [{ url: "/og-sunset.jpg", width: 1200, height: 630, alt: "A table by the sea at sunset" }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#12404c", colorScheme: "light dark" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Apply the saved / system theme before the page paints (no white flash). Pink Salmon is always light ("bright & airy"). */}
        <script dangerouslySetInnerHTML={{ __html: `if(location.pathname.indexOf("/pink-salmon")===0){document.documentElement.dataset.brand="pink-salmon"}else{try{var t=localStorage.getItem("sk-theme");if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}}` }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Inter:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <BrandProvider>
        <LangProvider>
        <CartProvider>
          {children}
          <SiteFooter />
          <ChatWidget />
          <CartDrawer />
          <SearchOverlay />
        </CartProvider>
        </LangProvider>
        </BrandProvider>
      </body>
    </html>
  );
}
