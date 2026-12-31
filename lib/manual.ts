import { readFileSync } from "node:fs";
import path from "node:path";
import { chapters, firstPage } from "../data/manual.ts";

/** The text of a chapter, the way it was written. */
export const textOf = (slug: string) => readFileSync(path.join(process.cwd(), "content", "manual", `${slug}.mdx`), "utf8");

/** On every second double page the words are on the right. */
export const isFlipped = (spread: number) => spread % 2 === 0;

/** Where a word is marked in the text, or nothing if it only stands at the back. */
export function placeOf(word: string) {
  for (const chapter of chapters)
    for (const [, no, id, text] of textOf(chapter.slug).matchAll(/<Spread no="(\d+)" id="([^"]+)">([\s\S]*?)<\/Spread>/g))
      if (text.includes(`<Word is="${word}"`))
        return {
          href: `/manual/${chapter.slug}#${id}`,
          page: firstPage(chapter) + 2 * Number(no) + (isFlipped(Number(no)) ? 1 : 0),
        };
}
