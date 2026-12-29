import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  images: {
    // AVIF first (smallest), WebP for browsers without it
    formats: ["image/avif", "image/webp"],
    // The largest photo is 1344px wide, so nothing above 1920 is needed
    deviceSizes: [480, 640, 750, 828, 1080, 1200, 1920],
    imageSizes: [32, 48, 64, 96, 128, 192, 256, 320, 384],
    // 60 is for soft backgrounds and tiny previews
    qualities: [60, 75],
    // 31 days: give a replaced picture a new file name so visitors see it
    minimumCacheTTL: 2678400,
  },
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
      {
        // Give a replaced video a new file name so returning visitors see it
        source: "/vid/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=2678400" }],
      },
    ];
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
