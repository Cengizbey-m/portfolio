"use client";

import { useState, type CSSProperties } from "react";
import { latestOnly } from "@/lib/latest";
import { sfx } from "@/lib/sound";
import { TINS, mix, type Mixed } from "./tins";

const INK = { stroke: "#0f1b2d", strokeWidth: 5, strokeLinejoin: "round", strokeLinecap: "round" } as const;

/** Five programs start, five tins go into the bucket. Every colour is made from a real SHA-256 value. */
export function Paint({ yesterday }: { yesterday: Mixed }) {
  const [swapped, setSwapped] = useState<boolean[]>(TINS.map(() => false));
  const [today, setToday] = useState(yesterday);
  const [only] = useState(latestOnly);

  function swap(tin: number) {
    const next = swapped.map((is, i) => (i === tin ? !is : is));
    setSwapped(next);
    void only(mix(next), setToday);
    sfx.move();
  }

  const first = swapped.indexOf(true);
  const same = first < 0;
  const others = swapped.filter(Boolean).length;

  return (
    <figure className="fm-page fm-plate" data-ink="navy">
      <div className="fm-stage">
        <div className="paint">
          <div className="paint-row">
            {TINS.map(({ real, other }, i) => (
              <div key={real} style={{ "--own": today.own[i], "--mix": today.after[i], "--i": i } as CSSProperties}>
                <button type="button" className="tin" aria-pressed={swapped[i]} onClick={() => swap(i)}>
                  <Tin bad={swapped[i]} />
                  <span>{swapped[i] ? other : real}</span>
                </button>
                <i className="paint-pour" />
                <i className="paint-pipe" />
              </div>
            ))}
          </div>
          <div className="paint-end">
            <div className="paint-card" style={{ "--mix": yesterday.after.at(-1) } as CSSProperties}>
              <b>Yesterday</b>
              <code>{yesterday.name}</code>
            </div>
            <b className="paint-sign display" aria-hidden="true">
              {same ? "=" : "≠"}
            </b>
            <div className="paint-fill" style={{ "--mix": today.after.at(-1) } as CSSProperties}>
              <Bucket name={today.name} />
            </div>
          </div>
        </div>
      </div>
      <div className="fm-panel">
        <p className="fm-says" role="status">
          {same
            ? "The same five programs in the same order give the same colour, today and in ten years."
            : first === 0 && others === 1
              ? "Wrong from the first tin on, and it wasn’t even a cheat, you only updated your BIOS. BitLocker keeps its key behind this colour, so it may ask you for the long one now."
              : first < 4
                ? `Tin ${first + 1} is different, so from there on every colour is wrong, no matter how honest the next tins are.`
                : "Only the last tin is different, and that is enough."}
        </p>
        <figcaption>
          <b /> Tap a tin to swap it. In a real TPM the bucket is called a PCR and holds a number, and the mixing is done by
          SHA-256. This page does the same sums and paints the results.
        </figcaption>
      </div>
    </figure>
  );
}

function Tin({ bad }: { bad: boolean }) {
  return (
    <svg viewBox="0 0 96 92" aria-hidden="true" {...INK}>
      <path d="M12 28C10-4 86-4 84 28" fill="none" strokeWidth="9" />
      <path d="M12 28C10-4 86-4 84 28" fill="none" stroke="#8fa3b5" strokeWidth="3" />
      <path d="M8 28v48c0 16 80 16 80 0V28z" fill={bad ? "#0f1b2d" : "#f7ecd6"} />
      <path d="M8 42v24c0 15 80 15 80 0V42c0 15-80 15-80 0z" fill="var(--own)" />
      <ellipse cx="48" cy="28" rx="40" ry="11" fill="var(--own)" />
      <path d="M22 31v14c0 6 9 6 9 0v-4c0-5 7-5 7 0v2" fill="var(--own)" strokeWidth="4" />
      {bad ? <path d="m62 50 14 15m0-17L61 67" stroke="#f7ecd6" strokeWidth="7" /> : null}
    </svg>
  );
}

function Bucket({ name }: { name: string }) {
  return (
    <svg
      className="paint-bucket"
      viewBox="0 0 230 180"
      role="img"
      aria-label={`The bucket in the booth. Its value starts with ${name}.`}
      {...INK}
    >
      <path d="M18 48C4-14 226-14 212 48" fill="none" strokeWidth="14" />
      <path d="M18 48C4-14 226-14 212 48" fill="none" stroke="#8fa3b5" strokeWidth="5" />
      <path d="m16 46 20 114c3 18 155 18 158 0l20-114z" fill="#8fa3b5" />
      <path d="m20 70 5 28c40 16 140 16 180 0l5-28c-40 18-150 18-190 0z" fill="#6f8598" />
      <ellipse cx="115" cy="46" rx="99" ry="25" fill="#5b7186" />
      <ellipse className="paint-surface" cx="115" cy="49" rx="87" ry="19" />
      <rect x="58" y="96" width="114" height="42" rx="3" fill="#fffaf0" strokeWidth="4" />
      <text x="115" y="124" textAnchor="middle" stroke="none" fill="#0f1b2d" className="paint-name">
        {name}
      </text>
    </svg>
  );
}
