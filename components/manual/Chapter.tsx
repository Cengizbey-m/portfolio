import { readFile } from "node:fs/promises";
import path from "node:path";
import type { CSSProperties, ReactNode } from "react";
import { MDXRemote } from "next-mdx-remote/rsc";
import { chapterOf, firstPage, lastPage } from "@/data/manual";
import { Spread } from "./Spread";
import { Try } from "./Try";
import { Word } from "./Word";
import "./manual.css";

type Props = {
  slug: string;
  /** The picture the chapter opens with. */
  opening: ReactNode;
  /** One figure for every double page, by the id of the page. */
  figures: Record<string, ReactNode>;
};

/** A chapter of the manual: content/manual/<slug>.mdx, laid out in double pages with its figures. */
export async function Chapter({ slug, opening, figures }: Props) {
  const chapter = chapterOf(slug);
  const source = await readFile(path.join(process.cwd(), "content", "manual", `${slug}.mdx`), "utf8");
  const first = firstPage(chapter);
  const at = (page: number) => ({ page, read: page / lastPage, chapter: chapter.name });

  return (
    <div className="fm" style={{ counterReset: `chapter ${chapter.no} figure` } as CSSProperties}>
      <div className="wrap">
        <Spread
          {...at(first)}
          flip
          words={
            <>
              <h1 className="display fm-name">{chapter.name}</h1>
              <p className="fm-line">{chapter.line}</p>
              <div className="fm-hurry">
                <h2>In a hurry?</h2>
                <dl>
                  {chapter.hurry.map(({ ask, answer }) => (
                    <div key={ask}>
                      <dt>{ask}</dt>
                      <dd>{answer}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </>
          }
          plate={opening}
        />
        <MDXRemote
          source={source}
          components={{
            Word,
            Try,
            Spread: ({ no, id, children }: { no: string; id: string; children: ReactNode }) => (
              <Spread {...at(first + 2 * Number(no))} id={id} flip={Number(no) % 2 === 0} words={children} plate={figures[id]} />
            ),
          }}
        />
      </div>
    </div>
  );
}
