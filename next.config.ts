import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // the year in the footer: fixed at build time, so the pages stay static
  env: { BUILD_YEAR: String(new Date().getFullYear()) },
  cacheComponents: true,
  partialPrefetching: true,
  // Vercel once restored a build cache from before the redesign and shipped its old stylesheet with the new pages.
  experimental: { turbopackFileSystemCacheForBuild: false },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      // the address before mohammedsamman.com: every old link lands on the same page
      { source: "/:path*", has: [{ type: "host", value: "mss--portfolio.vercel.app" }], destination: "https://mohammedsamman.com/:path*", permanent: true },
      // the card game and its score keeper are one product now
      { source: "/:lang(en|ar)/work/:slug(sheda-online|mor-scores)", destination: "/:lang/work/al-mawwar", permanent: true },
      // the suite and its website were two cards for one thing
      { source: "/:lang(en|ar)/work/mss-hub", destination: "/:lang/work/mss-suite", permanent: true },
      // taken out until they are developed further, so not permanent
      { source: "/:lang(en|ar)/work/:slug(nextrade|multi-chain-wallet)", destination: "/:lang/work", permanent: false },
    ];
  },
};

export default nextConfig;
