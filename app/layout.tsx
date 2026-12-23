import type { Metadata } from "next";
import { Albert_Sans } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/react";
import { ThemeProvider } from "@/components/ThemeProvider";
import { SteamShell } from "@/components/steam/SteamShell";

function normalizeSiteUrl(input?: string) {
  const raw = (input ?? "").trim();
  if (!raw) return "http://localhost:3000";
  // Vercel users often set this as "my-site.vercel.app" (no scheme). Normalize it.
  const withScheme = raw.startsWith("http://") || raw.startsWith("https://") ? raw : `https://${raw}`;
  try {
    // Ensure it's a valid absolute URL
    return new URL(withScheme).toString().replace(/\/$/, "");
  } catch {
    return "http://localhost:3000";
  }
}

const SITE_URL = normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);

// Steam's own face is Motiva Sans, a commercial font. Albert Sans (SIL Open Font
// License) has the same round geometry and proportions, and next/font serves
// it from this site, so no request goes to Google at runtime.
const albert = Albert_Sans({ subsets: ["latin", "latin-ext"], variable: "--font-albert", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Muhammed Cengiz | Full-Stack Developer",
    template: "%s · Muhammed Cengiz",
  },
  description:
    "Full-stack developer in the Greater Toronto Area. I built and run the booking and payments platform behind thetripman.com, my capstone team placed first of 50+ at Sheridan, and two of my projects are public with green CI. Canadian permanent resident, open to full-time roles.",
  keywords: [
    "Muhammed Cengiz",
    "Full-Stack Developer",
    "Software Developer",
    "Next.js",
    "TypeScript",
    "React",
    "Node.js",
    "PostgreSQL",
    "Python",
    "Toronto",
    "GTA",
    "Ontario",
    "Canada",
  ],
  authors: [{ name: "Muhammed Cengiz" }],
  creator: "Muhammed Cengiz",
  openGraph: {
    type: "website",
    title: "Muhammed Cengiz | Full-Stack Developer",
    description:
      "Full-stack developer in the GTA. Live platforms taking real payments, a capstone ranked #1 of 50+, and a shipped product. Canadian permanent resident, open to full-time roles.",
    url: SITE_URL,
    siteName: "Muhammed Cengiz",
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammed Cengiz | Full-Stack Developer",
    description:
      "Full-stack developer in the GTA. Production apps, a #1-ranked capstone, and Canadian PR.",
  },
  alternates: { canonical: "/" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={albert.variable} suppressHydrationWarning>
      <body
        className="antialiased"
      >
        <ThemeProvider>
          <SteamShell>{children}</SteamShell>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
