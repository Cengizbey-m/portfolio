"use client";

import { useState } from "react";
import { sfx } from "@/lib/sound";
import { CLAIMS } from "./said";

/** Six slips with things people say. A tap, and the clerk's stamp comes down on them. */
export function Claims() {
  const [stamped, setStamped] = useState<ReadonlySet<string>>(new Set([CLAIMS[0].says])); // one is done, to show how it goes

  function press(claim: string) {
    if (stamped.has(claim)) return;
    setStamped(new Set(stamped).add(claim));
    sfx.good();
  }

  const left = CLAIMS.length - stamped.size;

  return (
    <figure className="fm-page fm-plate" data-ink="tomato">
      <div className="fm-stage">
        <ul className="claims">
          {CLAIMS.map(({ says, stamp, why }) => {
            const open = stamped.has(says);
            return (
              <li key={says} data-open={open || undefined}>
                <button type="button" aria-expanded={open} onClick={() => press(says)}>
                  {says}
                </button>
                <p hidden={!open}>
                  <b>{stamp}</b> {why}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="fm-panel">
        <p className="fm-says" role="status">
          {left === CLAIMS.length - 1
            ? "Six things people say. Tap one, and the clerk stamps it."
            : left
              ? `${left} to go.`
              : "All six are stamped. The last page of this chapter says where the answers come from."}
        </p>
        <figcaption>
          <b /> Every stamp has a source. They are listed at the end of this chapter.
        </figcaption>
      </div>
    </figure>
  );
}
