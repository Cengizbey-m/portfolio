import type { Metadata } from "next";

/** What other programs show for a link to a page of the manual. */
export function cardOf(file: string, alt: string): Pick<Metadata, "openGraph" | "twitter"> {
  const card = { url: `/share/${file}.jpg`, width: 1200, height: 630, alt };
  return {
    openGraph: { type: "article", siteName: "Muhammed Cengiz", locale: "en_CA", images: [card] },
    twitter: { card: "summary_large_image", images: [card] },
  };
}
