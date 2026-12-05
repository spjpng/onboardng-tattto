import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    // Every image is served from public/images/. No GoHighLevel (assets.cdn.filesafe.space) URLs.
  },
};

export default nextConfig;
