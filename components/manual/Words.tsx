"use client";

import Link from "next/link";
import { useState } from "react";
import type { Entry } from "@/data/words";

type Placed = Entry & { place?: { href: string; page: number } };

/** The words at the back, with a search that looks at the names first and then at what they mean. */
export function Words({ words }: { words: Placed[] }) {
  const [query, setQuery] = useState("");
  const wanted = query.trim().toLowerCase();
  const found = [
    ...words.filter(({ name }) => name.toLowerCase().includes(wanted)),
    ...words.filter(({ name, means }) => !name.toLowerCase().includes(wanted) && means.toLowerCase().includes(wanted)),
  ];

  return (
    <>
      <div className="fm-search">
        <label className="field">
          Find a word
          <input type="search" autoComplete="off" value={query} onChange={(event) => setQuery(event.target.value)} />
        </label>
        <p role="status">{wanted ? `${found.length} of ${words.length}` : `${words.length} words`}</p>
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
