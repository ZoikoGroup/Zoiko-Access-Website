import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  experimental: {
    agentFeedback: true,
    agentUpgrade: "security",
    cpus: 4,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // REMOVED for static hosting:
  //   cacheComponents: true, partialPrefetching: true
  //     These rely on a Next.js server to fill in dynamic parts of a page,
  //     so they don't fit a static export.
  //   rewrites() for /private_practices
  //     Not supported with output: "export". Now done in Caddy.
};

export default nextConfig;
