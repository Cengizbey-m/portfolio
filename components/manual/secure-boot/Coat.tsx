"use client";

import { useEffect, useState } from "react";
import { fingerprint, letIn, type Look } from "@/lib/door";
import { latestOnly, once } from "@/lib/latest";
import { openBooth, stamp, type Booth } from "@/lib/seal";
import { sfx } from "@/lib/sound";
import { Card } from "./Card";
import { Guest } from "./Guest";

/** The file, and the same file with one letter changed: a small l became a 1. */
const FILE = "old loader of Windows";
const FORGED = "old 1oader of Windows";

type Office = { microsoft: Booth; card: Uint8Array<ArrayBuffer>; prints: Record<"file" | "forged" | "before", string> };

/** Signs the old loader, the way it was done before anybody knew about the hole. */
async function open(): Promise<Office> {
  const microsoft = await openBooth();
  const [file, forged, before] = await Promise.all([FILE, FORGED, "some other old file"].map(fingerprint));
  return { microsoft, card: await stamp(microsoft, FILE), prints: { file, forged, before } };
}

/** The evening before anybody has pressed a button. */
const knockForTheFirstTime = async () => knock(await open(), { listed: false, forged: false, tried: false });

type Night = { office: Office; look: Look; listed: boolean; forged: boolean; tried: boolean };

function endOf({ look, listed, forged, tried }: Night) {
  if (!tried) return "The card is from Microsoft, and it is real. The coat looks a bit long, though.";
  if (look.enters) return "It had a real card, so in it went, and nobody asked who else was under the coat.";
  if (listed && !forged) return "The card is as real as before, but now this fingerprint is on the second list, so it stays out.";
  return listed
    ? "With another letter it has another fingerprint, which isn’t on the list. But now the card doesn’t fit any more, so it stays out all the same."
    : "It isn’t on any list, but the card was signed for another file, so it stays out.";
}

/** Fig. 2.3: an old loader with a real card, and what it brings in under its coat. */
export function Coat() {
  const [first] = useState(() => once(knockForTheFirstTime));
  const [night, setNight] = useState<Night>();
  const [only] = useState(latestOnly);

  useEffect(() => {
    if (!only.asked()) void only(first(), setNight);
  }, [only, first]);

  async function again(change?: Partial<Pick<Night, "listed" | "forged">>) {
    // First the coat goes in as it is, then the rest can be tried.
    const { office, listed, forged, tried } = night ?? (await first());
    if (tried === !change) return;
    void only(knock(office, { listed, forged, tried: true, ...change }), (next) => {
      setNight(next);
      if (next.look.enters) sfx.good();
      else sfx.over();
    });
  }

  const { listed = false, forged = false, tried = false, look, office: ready } = night ?? {};
  const inside = tried && !!look?.enters;
  const print = ready?.prints[forged ? "forged" : "file"];

  return (
    <figure className="fm-page fm-plate" data-ink="violet">
      <div className="fm-stage">
        <div className="coat">
          <svg
            viewBox="0 0 330 440"
            role="img"
            aria-label={
              inside ? "The coat is open, and a bootkit looks out of it." : "A file in a very long coat, with a card in its hand."
            }
            stroke="#0f1b2d"
            strokeWidth="5"
            strokeLinejoin="round"
            strokeLinecap="round"
          >
            <path d="M-2000 424h4000" strokeWidth="8" />
            <path d="M118 400v18M196 400v18" strokeWidth="9" />
            <path d="M124 426H94c-4 0-4-10 6-10h24zM190 426h30c4 0 4-10-6-10h-24z" fill="#0f1b2d" />
            {inside ? (
              <>
                <path d="M96 176h126v228H96z" fill="#0b1522" />
                <g transform="translate(102 222) scale(.95)">
                  <Guest is="cheat" />
                </g>
                <path d="M92 164 40 398c-2 8 2 12 8 12h46l28-206z" fill="#d8b378" />
                <path d="m226 164 52 234c2 8-2 12-8 12h-46l-28-206z" fill="#d8b378" />
                <path d="M66 330h30M224 330h30" strokeWidth="4" />
              </>
            ) : (
              <>
                <path d="M92 164 62 398c-1 8 3 12 9 12h176c6 0 10-4 9-12l-30-234z" fill="#d8b378" />
                <path d="M159 206v204" strokeWidth="4" />
                <path d="M84 296h150" strokeWidth="16" stroke="#0f1b2d" />
                <path d="M84 296h150" strokeWidth="7" stroke="#8a5a2a" />
                <path d="M144 284h30v24h-30z" fill="#f2b134" strokeWidth="4" />
                <path d="M90 340h34M194 340h34" strokeWidth="4" />
                <circle cx="176" cy="240" r="5" fill="#8a5a2a" strokeWidth="3" />
                <circle cx="176" cy="268" r="5" fill="#8a5a2a" strokeWidth="3" />
              </>
            )}
            <path d="M106 34h84l28 28v114H106z" fill="#fffaf0" />
            <path d="m94 150 40-6 25 62-52 14zM224 150l-40-6-25 62 52 14z" fill="#c29a5c" />
            <g strokeWidth="4">
              <circle cx="138" cy="98" r="13" fill="#fff" />
              <circle cx="184" cy="98" r="13" fill="#fff" />
              <circle cx={inside ? 138 : 144} cy="101" r="5" fill="#0f1b2d" stroke="none" />
              <circle cx={inside ? 184 : 190} cy="101" r="5" fill="#0f1b2d" stroke="none" />
              <path d={inside ? "M142 126q19 14 38-2" : "M148 130h26"} fill="none" />
            </g>
            <path d="M64 62c30 12 164 12 196 0 4 10-4 18-20 22-40 10-118 10-156 0-16-4-24-12-20-22z" fill="#8a5a2a" />
            <path d="M106 66c0-36 4-54 22-56 12-1 18 8 34 8s22-9 34-8c18 2 24 20 24 56-26 8-88 8-114 0z" fill="#8a5a2a" />
            <path d="M106 54c30 8 84 8 114 0v12c-30 8-84 8-114 0z" fill="#e5482d" strokeWidth="4" />
            <path d="M226 190c26 6 44 18 52 34l-20 22c-10-10-20-14-32-16z" fill="#d8b378" />
            <g transform="translate(150 126)">
              {ready ? <Card seal={ready.card} /> : null}
              <circle cx="126" cy="100" r="13" fill="#fffaf0" />
            </g>
          </svg>
          <div className="coat-list">
            <b>Stays out</b>
            <ul>
              <li>{ready?.prints.before}</li>
              {listed ? <li data-on={!forged || undefined}>{ready?.prints.file}</li> : null}
            </ul>
          </div>
          <p className="coat-print">
            <span>{forged ? FORGED : FILE}</span>
            <code>{print}</code>
          </p>
        </div>
      </div>
      <div className="fm-panel">
        <div className="fm-tools">
          <button type="button" className="btn btn-small" aria-disabled={tried} onClick={() => again()}>
            Let it in
          </button>
          <button
            type="button"
            className="btn btn-small btn-line"
            aria-pressed={listed}
            aria-disabled={!tried}
            onClick={() => again({ listed: !listed })}
          >
            Send the new list
          </button>
          <button
            type="button"
            className="btn btn-small btn-line"
            aria-pressed={forged}
            aria-disabled={!tried}
            onClick={() => again({ forged: !forged })}
          >
            Change one letter
          </button>
        </div>
        <p className="fm-says" role="status">
          {night ? endOf(night) : null}
        </p>
        <figcaption>
          <b /> The fingerprint is the start of a real SHA-256 of the name on the tag. On your PC the first list is called db and
          the second one dbx. If a file is on both, dbx wins.
        </figcaption>
      </div>
    </figure>
  );
}

async function knock(office: Office, { listed, forged, tried }: Pick<Night, "listed" | "forged" | "tried">): Promise<Night> {
  const banned = new Set([office.prints.before, ...(listed ? [office.prints.file] : [])]);
  const guest = { file: forged ? FORGED : FILE, card: office.card };
  return { office, listed, forged, tried, look: await letIn(guest, { trusted: { Microsoft: office.microsoft }, banned }) };
}
