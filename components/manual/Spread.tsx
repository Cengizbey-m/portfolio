import type { CSSProperties, ReactNode } from "react";

type Props = {
  /** The number of the left page. */
  page: number;
  /** How far into the booklet this is, from 0 to 1. */
  read: number;
  /** What it says next to the page numbers. */
  chapter: string;
  id?: string;
  /** The words go on the right page. They stay first in the document, for ears and for phones. */
  flip?: boolean;
  words: ReactNode;
  plate: ReactNode;
};

/** Two open pages: one to read and one to look at. */
export function Spread({ page, read, chapter, id, flip, words, plate }: Props) {
  return (
    <section id={id} className={flip ? "fm-spread flip" : "fm-spread"} style={{ "--read": read.toFixed(3) } as CSSProperties}>
      <div className="fm-page fm-words">
        {words}
        <p className="fm-foot">
          <b>
            <span className="sr-only">Page </span>
            {flip ? page + 1 : page}
          </b>
          {chapter}
        </p>
      </div>
      {plate}
    </section>
  );
}
