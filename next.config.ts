import type { NextConfig } from "next";

// Every script, style, font, image and video on this site is served from the
// site itself (Vercel Analytics too, under /_vercel), so the policy can stay on
// 'self'. 'unsafe-inline' is needed for the inline scripts Next.js and the
// theme switcher write into the HTML; nonces would force every page to render
// per request instead of being static. Production only: the dev server needs eval.
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "media-src 'self'",
  "connect-src 'self'",
  "frame-src 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const securityHeaders = [
  ...(process.env.NODE_ENV === "production" ? [{ key: "Content-Security-Policy", value: csp }] : []),
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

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
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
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
