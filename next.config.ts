import type { NextConfig } from "next";

/**
 * Optional sub-path the site is served from, e.g. "/my-website" for a GitHub
 * Pages project site (username.github.io/my-website). Leave unset when the
 * site lives at the root of its domain.
 */
const basePath = process.env.BASE_PATH ?? "";

const nextConfig: NextConfig = {
  // Static HTML export: `npm run build` writes a self-contained site to `out/`
  // that can be hosted anywhere (GitHub Pages, Netlify, Vercel, a university
  // web server). Cache Components and Partial Prefetching are not supported
  // with static export, so they are left disabled.
  output: "export",
  ...(basePath && { basePath }),
  // Static export has no image-optimization server; images are pre-sized instead.
  images: { unoptimized: true },
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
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
