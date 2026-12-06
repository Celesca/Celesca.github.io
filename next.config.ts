import type { NextConfig } from "next";

// Static export for GitHub Pages (user site, served at domain root: no basePath).
// cacheComponents / partialPrefetching are unsupported with output: 'export'.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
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
