import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // oxlint-disable-next-line eslint/require-await -- Next.js requires a Promise for static redirects.
  async redirects() {
    return [{ source: "/live", destination: "/", permanent: false }];
  },
  devIndicators: false,
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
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
