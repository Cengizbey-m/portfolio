import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  experimental: {
    // Off on purpose. With Turbopack's build cache on (the default in Next 16.4),
    // Vercel restored the previous build's cache and shipped the old compiled
    // app/globals.css with an otherwise new build (Dec 2026). The site is small,
    // so a clean compile on every deploy costs little.
    turbopackFileSystemCacheForBuild: false,
  },
  // Printed in the footer: which commit is live and when it was built.
  env: {
    BUILD_SHA: process.env.VERCEL_GIT_COMMIT_SHA ?? "",
    BUILD_DATE: new Date().toISOString(),
  },
  async redirects() {
    return [
      // Community folded into the profile (reviews -> profile comments).
      { source: "/community", destination: "/", permanent: true },
      { source: "/community/:path*", destination: "/", permanent: true },
      // Projects index folded into the Library (case studies stay at /projects/[slug]).
      { source: "/projects", destination: "/library", permanent: true },
      // The trading-card inventory was removed in Dec 2026; badges are the real collection.
      { source: "/inventory", destination: "/badges", permanent: true },
    ];
  },
};

export default nextConfig;
