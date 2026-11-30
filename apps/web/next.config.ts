import type { NextConfig } from "next";

// Static export: the public site is plain HTML/CSS/JS served by Cloudflare.
// Dynamic features (AI chat, bookings, dashboard data) call the API worker in apps/api.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
