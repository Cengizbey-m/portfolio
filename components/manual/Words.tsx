"use client";

import Link from "next/link";
import { useState } from "react";
import type { Entry } from "@/data/words";
import { find } from "@/lib/find";

type Placed = Entry & { place?: { href: string; page: number } };

/** The words at the back, and a search that also knows what else people call them. */
export function Words({ words }: { words: Placed[] }) {
  const [query, setQuery] = useState("");
  const found = find(words, query);

  return (
    <>
      <div className="fm-search">
        <label className="field">
          Find a word
          <input type="search" autoComplete="off" value={query} onChange={(event) => setQuery(event.target.value)} />
        </label>
        <p role="status">{query.trim() ? `${found.length} of ${words.length}` : `${words.length} words`}</p>
      </div>
      {found.length ? (
        <dl className="fm-glossary">
          {found.map(({ id, name, means, place }) => (
            <div key={id} id={`w-${id}`}>
              <dt>{name}</dt>
              <dd>
                {means}
                {place ? (
                  <>
                    {" "}
                    <Link href={place.href}>Page {place.page}</Link>
                  </>
                ) : null}
              </dd>
            </div>
          ))}
        </dl>
      ) : (
        <p className="fm-missing">
          Not in here yet. <Link href="/contact">Tell me which word it was</Link>, and it goes into the next printing.
        </p>
      )}
    </>
  );
}
