import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "**.marktplaats.com" },
      { protocol: "https", hostname: "**.autoscout24.net" },
    ],
  },
};

export default nextConfig;
