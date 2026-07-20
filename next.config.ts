import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Next's default is WebP only. AVIF first buys another ~20-30% on
    // photographic content; WebP stays as the fallback, and browsers that
    // advertise neither still get JPEG. Order matters — it's a preference list.
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
