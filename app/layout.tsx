import type { Metadata, Viewport } from "next";
import { Albert_Sans } from "next/font/google";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/react";
import { siteUrl } from "@/lib/site";
import { skyScript } from "@/lib/sky";
import "./globals.css";

// Both are under the SIL Open Font License, and both are served from this site.
const albert = Albert_Sans({ subsets: ["latin", "latin-ext"], variable: "--font-albert", display: "swap" });
const anybody = localFont({
  src: "./fonts/anybody.woff2",
  weight: "700 900",
  declarations: [{ prop: "font-stretch", value: "50% 150%" }],
  variable: "--font-anybody",
  display: "swap",
});

const title = "Muhammed Cengiz | Full-Stack Developer";
const description =
  "Full-stack developer in Toronto. I built and run the booking and payments platform behind thetripman.com, and my capstone team placed first of more than fifty at Sheridan. Open to full-time roles, GTA or remote.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: "%s · Muhammed Cengiz" },
  description,
  authors: [{ name: "Muhammed Cengiz" }],
  creator: "Muhammed Cengiz",
  // Without a title here, every page passes on its own title and description when its link is shared.
  openGraph: { type: "website", siteName: "Muhammed Cengiz", locale: "en_CA" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#16293f",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // The script below may add a class to <html> before React starts.
    <html lang="en" className={`${albert.variable} ${anybody.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: skyScript }} />
      </head>
      <body className="antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
