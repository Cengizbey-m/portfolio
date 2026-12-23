import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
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
