import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { MDXRemote } from "next-mdx-remote/rsc";
import { chapterOf, chapters, checked, firstPage, lastPage, soon, type Chapter as Data } from "@/data/manual";
import { isFlipped, textOf } from "@/lib/manual";
import { Hand } from "./Hand";
import { Linked } from "./Linked";
import { Spread } from "./Spread";
import { Tabs } from "./Tabs";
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
export function Chapter({ slug, opening, figures }: Props) {
  const chapter = chapterOf(slug);
  const first = firstPage(chapter);
  const end = chapter.spreads + 1;
  const at = (page: number) => ({ page, read: page / lastPage, chapter: chapter.name });

  return (
    <div className="fm" style={{ counterReset: `chapter ${chapter.no} figure` } as CSSProperties}>
      <Tabs here={slug} />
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
                      <dd>
                        <Linked>{answer}</Linked>
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </>
          }
          plate={opening}
        />
        <MDXRemote
          source={textOf(slug)}
          components={{
            Word,
            Try,
            Spread: ({ no, id, children }: { no: string; id: string; children: ReactNode }) => (
              <Spread {...at(first + 2 * Number(no))} id={id} flip={isFlipped(Number(no))} words={children} plate={figures[id]} />
            ),
          }}
        />
        <Spread
          {...at(first + 2 * end)}
          id="sources"
          flip={isFlipped(end)}
          words={
            <>
              <h2>Where this comes from</h2>
              <ul className="fm-sources">
                {chapter.sources.map(({ title, by, url }) => (
                  <li key={url}>
                    <a href={url} target="_blank" rel="noreferrer">
                      {title}
                    </a>{" "}
                    <span>{by}</span>
                  </li>
                ))}
              </ul>
              <p className="fm-checked">Last checked on {checked}.</p>
            </>
          }
          plate={<Onward chapter={chapter} />}
        />
      </div>
    </div>
  );
}

/** The last page of a chapter: on to the next one, or to the person who had all this printed. */
function Onward({ chapter }: { chapter: Data }) {
  const next = chapters.find(({ no }) => no === chapter.no + 1);
  if (next)
    return (
      <div className="fm-page fm-plate fm-onward" data-ink={next.ink}>
        <Link href={`/manual/${next.slug}`}>
          <span>Chapter {next.no}</span>
          <b className="display">{next.name}</b>
          <span>{next.line}</span>
          <Hand />
        </Link>
      </div>
    );
  return (
    <div className="fm-page fm-plate fm-onward" data-ink="navy">
      <div>
        <b className="display">The end, for now</b>
        <div>
          <p>Still at the printer&rsquo;s:</p>
          <ul>
            {soon.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </div>
        <p>The one who had this booklet printed is looking for a junior developer job in Toronto.</p>
        <p className="fm-tools">
          <Link href="/resume" className="btn">
            Read the resume
          </Link>
          <Link href="/manual" className="btn btn-line">
            Back to the contents
          </Link>
        </p>
      </div>
    </div>
  );
}
