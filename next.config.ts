import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // ~12 KB of CSS goes in the HTML, so first paint on a slow phone doesn't wait
  // for a second round trip.
  experimental: { inlineCss: true },
  images: {
    // Next's default is WebP only. AVIF first buys another ~20-30% on
    // photographic content; WebP stays as the fallback, and browsers that
    // advertise neither still get JPEG. Order matters — it's a preference list.
    formats: ["image/avif", "image/webp"],
  },
  // The interest route attaches the spec-sheet PDFs to its email. Files in
  // public/ are served by the CDN, not bundled into functions, so pull them
  // into this one function's trace explicitly.
  outputFileTracingIncludes: {
    "/api/interest": ["./public/specs/**/*"],
  },
};

export default nextConfig;
