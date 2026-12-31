"use client";

import { useEffect, useRef, useState } from "react";
import { askForKey, fits, openBooth, sealPath, stamp, type Booth } from "@/lib/seal";
import { sfx } from "@/lib/sound";

type Seal = { bytes: Uint8Array<ArrayBuffer>; picture: string };
type Check = { text: string; good: boolean };

const wait = (ms: number) =>
  new Promise((done) => setTimeout(done, matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : ms));

const hex = (bytes: Uint8Array) => Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0").toUpperCase());

/** The booth. The paper is pushed through the slot, stamped with a real signature and pushed back out. */
export function Clerk() {
  const booth = useRef<Promise<Booth>>(undefined);
  const [text, setText] = useState("One seat in the ranked match, please.");
  const [seal, setSeal] = useState<Seal>();
  const [check, setCheck] = useState<Check>();
  const [clerk, setClerk] = useState<"waits" | "stamps" | "refuses">("waits");
  const [inside, setInside] = useState(false);
  const [refusal, setRefusal] = useState<{ name: string; message: string }>();

  useEffect(() => {
    booth.current ??= openBooth();
  }, []);

  const good = check?.text === text ? check.good : undefined;

  async function push() {
    setRefusal(undefined);
    setInside(true);
    await wait(420);
    const bytes = await stamp(await booth.current!, text);
    setClerk("stamps");
    await wait(520);
    sfx.good();
    setSeal({ bytes, picture: sealPath(bytes, 46) });
    setCheck({ text, good: await fits(await booth.current!, text, bytes) });
    setClerk("waits");
    setInside(false);
  }

  async function write(next: string) {
    setText(next);
    setRefusal(undefined);
    if (seal) setCheck({ text: next, good: await fits(await booth.current!, next, seal.bytes) });
  }

  async function beg() {
    setClerk("refuses");
    setRefusal(await askForKey(await booth.current!));
    await wait(900);
    setClerk("waits");
  }

  const changeOneLetter = () =>
    write(
      text.replace(/[a-z]/i, (letter) => (letter.toLowerCase() === "z" ? "a" : String.fromCharCode(letter.charCodeAt(0) + 1))),
    );

  return (
    <figure className="fm-page fm-plate" data-ink="teal">
      <div className="fm-stage">
        <div className={`clerk ${clerk}`}>
          <Booth />
          <div className="clerk-mouth">
            <div className="clerk-paper" data-inside={inside || undefined} data-broken={good === false || undefined}>
              <label htmlFor="clerk-paper">Your paper</label>
              <textarea
                id="clerk-paper"
                rows={3}
                maxLength={70}
                value={text}
                disabled={inside}
                onChange={(e) => write(e.target.value)}
              />
              {seal ? (
                <svg className="clerk-seal" viewBox="-50 -50 100 100" aria-hidden="true">
                  <path d={seal.picture} />
                  <circle r="25" />
                  <text y="-3">{hex(seal.bytes.slice(0, 2)).join(" ")}</text>
                  <text y="12">{hex(seal.bytes.slice(2, 4)).join(" ")}</text>
                </svg>
              ) : null}
            </div>
          </div>
        </div>
      </div>
      <div className="fm-panel">
        <div className="fm-tools">
          <button type="button" className="btn btn-small" disabled={inside || !text.trim()} onClick={push}>
            Push it through
          </button>
          <button type="button" className="btn btn-small btn-line" disabled={inside || !seal} onClick={changeOneLetter}>
            Change one letter
          </button>
          <button type="button" className="btn btn-small btn-line" disabled={inside} onClick={beg}>
            Ask for the stamp itself
          </button>
        </div>
        <p className="fm-says" role="status">
          {refusal
            ? `“No.” Your browser means it: ${refusal.name}, ${refusal.message}`
            : inside
              ? "Thunk."
              : good === undefined
                ? "No stamp yet."
                : good
                  ? "The stamp fits. This paper was in the booth, and nobody has changed it since."
                  : "The stamp doesn't fit any more. It was made for other words, so this paper is worth nothing."}
        </p>
        <figcaption>
          <b /> The clerk is played by your browser, with a key it made a moment ago. A web page can&rsquo;t reach the TPM in your
          PC, and that is how it should be.
        </figcaption>
      </div>
    </figure>
  );
}

function Booth() {
  return (
    <svg
      className="clerk-booth"
      viewBox="0 0 480 330"
      role="img"
      aria-label="A clerk with a cap and a stamp behind the window of a small locked booth. The sign on the roof says TPM."
    >
      <defs>
        <clipPath id="clerk-window">
          <path d="M100 118h280v150H100z" />
        </clipPath>
      </defs>
      {/* walls and window */}
      <path d="M52 96h376v234H52z" fill="#46a79f" />
      <path d="M52 96h28v234H52z" fill="#2c8f8d" />
      <path d="M54.500 96v234M425.500 96v234" stroke="#0f1b2d" strokeWidth="5" />
      <path d="M100 118h280v150H100z" fill="#0b1522" stroke="#0f1b2d" strokeWidth="5" />
      <g clipPath="url(#clerk-window)">
        <path d="M240 20 60 330h360z" fill="#1c3650" />
        <path d="M205 118h70v9h-70z" fill="#f2b134" />
        <g className="clerk-body">
          <path d="M146 290c0-46 28-60 70-64h48c42 4 70 18 70 64z" fill="#e5482d" stroke="#0f1b2d" strokeWidth="5" />
          <path d="m218 226 22 26 22-26z" fill="#f7ecd6" stroke="#0f1b2d" strokeWidth="4" strokeLinejoin="round" />
          <path d="m234 246 6-6 6 6-3 24h-6z" fill="#0f1b2d" />
          <g className="clerk-head">
            <path
              d="M202 178c0-24 14-34 38-34s38 10 38 34v14c0 24-16 42-38 42s-38-18-38-42z"
              fill="#f7ecd6"
              stroke="#0f1b2d"
              strokeWidth="5"
            />
            <path
              d="M196 170c-2-34 18-50 44-50s46 16 44 50c-26-9-62-9-88 0z"
              fill="#22689b"
              stroke="#0f1b2d"
              strokeWidth="5"
              strokeLinejoin="round"
            />
            <path d="M190 176c30-15 70-15 100 0-4 5-10 7-16 5-22-6-46-6-68 0-6 2-12 0-16-5z" fill="#0f1b2d" />
            <circle cx="240" cy="146" r="8" fill="#f2b134" stroke="#0f1b2d" strokeWidth="3" />
            <g fill="#cfe9f2" stroke="#0f1b2d" strokeWidth="4">
              <circle cx="223" cy="194" r="13" />
              <circle cx="257" cy="194" r="13" />
              <path d="M236 192c2-3 6-3 8 0" fill="none" />
            </g>
            <g className="clerk-eyes" fill="#0f1b2d">
              <circle cx="223" cy="195" r="4.500" />
              <circle cx="257" cy="195" r="4.500" />
            </g>
            <path d="M212 219c8-10 20-11 28-4 8-7 20-6 28 4-10 5-20 5-28-1-8 6-18 6-28 1z" fill="#0f1b2d" />
          </g>
        </g>
        <g className="clerk-arm" stroke="#0f1b2d" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round">
          <path d="M300 296c-4-30 4-50 26-66l22 16c-14 14-18 30-14 50z" fill="#e5482d" />
          <path d="M318 226 332 214l24 18-10 16z" fill="#fffaf0" />
          <path d="M338 206h22v26h-22z" fill="#c8791a" />
          <path d="M324 232h50c5 0 7 3 7 7v11h-64v-11c0-4 2-7 7-7z" fill="#c8791a" />
          <path d="M317 250h64v9h-64z" fill="#e5482d" />
          <circle cx="349" cy="184" r="14" fill="#c8791a" />
          <path d="M328 204c0-7 4-10 11-10h20c8 0 11 5 9 9 5 2 5 9 0 11 3 5-1 10-8 10h-20c-8 0-12-6-12-20z" fill="#f7ecd6" />
          <path d="M368 203h-15M368 214h-15" fill="none" strokeWidth="3.500" />
        </g>
      </g>
      <path d="M100 118h280v150H100z" fill="none" stroke="#0f1b2d" strokeWidth="5" />
      <path d="M88 262h304v20H88z" fill="#f7ecd6" stroke="#0f1b2d" strokeWidth="5" strokeLinejoin="round" />
      {/* roof */}
      <path d="M62 48h356l26 46H36z" fill="#e5482d" stroke="#0f1b2d" strokeWidth="5" strokeLinejoin="round" />
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M${97.6 + i * 71.2} 50.500h35.600l${-6 + i * 5.2} 41h${-40.8}z`} fill="#f7ecd6" />
      ))}
      <path
        d={`M36 94${"a20.400 18 0 0 0 40.800 0".repeat(10)}z`}
        fill="#f7ecd6"
        stroke="#0f1b2d"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      {[1, 3, 5, 7, 9].map((i) => (
        <path
          key={i}
          d={`M${36 + (i - 1) * 40.8} 94a20.400 18 0 0 0 40.800 0z`}
          fill="#e5482d"
          stroke="#0f1b2d"
          strokeWidth="5"
          strokeLinejoin="round"
        />
      ))}
      <path d="M36 94h408" stroke="#0f1b2d" strokeWidth="5" />
      {/* sign */}
      <path d="M190 48V34M290 48V34" stroke="#0f1b2d" strokeWidth="6" />
      <rect x="164" y="3" width="152" height="50" rx="4" fill="#f2b134" stroke="#0f1b2d" strokeWidth="5" />
      <text x="240" y="41" textAnchor="middle" className="clerk-sign">
        TPM
      </text>
      <text x="240" y="308" textAnchor="middle" className="clerk-small">
        PAPERS ONLY
      </text>
      <rect x="82" y="318" width="316" height="24" rx="12" fill="#0b1522" />
      <text className="clerk-thunk" x="392" y="176" transform="rotate(-9 392 176)">
        THUNK
      </text>
    </svg>
  );
}
