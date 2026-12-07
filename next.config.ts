import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
    cpus: 4,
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
  async rewrites() {
    return [
      {
        source: "/private_practices",
        destination: "/private-practices",
      },
    ];
  },
};

export default nextConfig;
// next.config.js (CommonJS)
const nextConfig = { output: 'export', images: { unoptimized: true } };
module.exports = nextConfig;

// next.config.mjs
const nextConfig = { output: 'export', images: { unoptimized: true } };
export default nextConfig;