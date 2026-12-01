import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SiteFooter } from "@/components/SiteFooter";
import { ChatWidget } from "@/components/ChatWidget";
import { CartProvider } from "@/components/CartProvider";
import { CartDrawer } from "@/components/CartDrawer";
import { SearchOverlay } from "@/components/SearchOverlay";

export const metadata: Metadata = {
  title: { default: "Sunset Kitchen Jomtien — Thai food by the beach", template: "%s · Sunset Kitchen" },
  description: "Thai & international food on Jomtien Beach. Book a table 24/7 with our AI assistant, in your language.",
};

export const viewport: Viewport = { themeColor: "#12404c" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Inter:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <CartProvider>
          {children}
          <SiteFooter />
          <ChatWidget />
          <CartDrawer />
          <SearchOverlay />
        </CartProvider>
      </body>
    </html>
  );
}
