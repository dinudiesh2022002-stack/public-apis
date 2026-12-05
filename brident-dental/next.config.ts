import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fully static site: exported to `out/` and served from Netlify's CDN.
  output: "export",
  images: {
    // Photos in /public/images are already resized WebP files.
    unoptimized: true,
  },
  trailingSlash: true,
  poweredByHeader: false,
};

export default nextConfig;
