"use client";

import { useState } from "react";
import { names, stateOn, type Pc } from "@/lib/names";
import { sfx } from "@/lib/sound";

const DAYS = 365;
const dayOf = (day: number) => new Date(Date.UTC(2026, 0, 1 + day));
const iso = (date: Date) => date.toISOString().slice(0, 10);
const write = (date: Date, options: Intl.DateTimeFormatOptions) =>
  date.toLocaleDateString("en-US", { timeZone: "UTC", ...options });

function meaningOf({ starts, lists, loader }: ReturnType<typeof stateOn>, { renewed }: Pc) {
  if (!starts)
    return "Windows has a new loader by now, with a new name on its card, and this BIOS only knows the old ones. The bouncer sends Windows home.";
  if (renewed)
    return "The new names came in time, so none of the three days makes a difference here. Most PCs are like this one.";
  if (!lists)
    return loader
      ? "It starts as if nothing had happened, but the second list doesn’t get any longer."
      : "It still starts. But its loader stays the way it was in October, with every hole that is found from now on.";
  return "All three names are still good, so there is nothing to do yet.";
}

/** Fig. 2.4: the names on the first list, and the year in which they ran out. */
export function Names() {
  const [day, setDay] = useState(DAYS - 1);
  const [pc, setPc] = useState<Pc>({ renewed: false, reset: false });
  const date = dayOf(day);
  const today = iso(date);
  const now = stateOn(today, pc);
  /** What hangs on the wall is what this BIOS knows. */
  const fresh = pc.renewed && !pc.reset;

  const flip = (which: keyof Pc) => () => {
    setPc((last) => ({ ...last, [which]: !last[which] }));
    sfx.move();
  };

  return (
    <figure className="fm-page fm-plate" data-ink="sky">
      <div className="fm-stage">
        <div className="names">
          <ul className="names-wall">
            {names.map(({ name, signs, until }) => {
              const out = today > until;
              return (
                <li key={name} data-out={(out && !fresh) || undefined} data-new={fresh || undefined}>
                  <span>{signs}</span>
                  <b>Microsoft</b>
                  <span>
                    {fresh ? "New since 2023" : `2011 to ${write(new Date(until), { month: "long", day: "numeric" })}, 2026`}
                  </span>
                </li>
              );
            })}
          </ul>
          <div className="names-day">
            <p className="names-page">
              <span>{write(date, { month: "long" })}</span>
              <b>{date.getUTCDate()}</b>
              <span>2026</span>
            </p>
            <ul>
              <Line good={now.starts}>The PC starts</Line>
              <Line good={now.starts && now.lists}>New lists arrive</Line>
              <Line good={now.starts && now.loader}>New loaders arrive</Line>
            </ul>
          </div>
          <label className="fm-slide">
            <span className="sr-only">Day of the year 2026</span>
            <input
              type="range"
              min={0}
              max={DAYS - 1}
              value={day}
              aria-valuetext={write(date, { month: "long", day: "numeric" })}
              onChange={(event) => setDay(Number(event.target.value))}
            />
          </label>
        </div>
      </div>
      <div className="fm-panel">
        <div className="fm-tools">
          <button type="button" className="btn btn-small btn-line" aria-pressed={pc.renewed} onClick={flip("renewed")}>
            New names arrived
          </button>
          <button type="button" className="btn btn-small btn-line" aria-pressed={pc.reset} onClick={flip("reset")}>
            Old BIOS, set to defaults
          </button>
        </div>
        <p className="fm-says" role="status">
          {meaningOf(now, pc)}
        </p>
        <figcaption>
          <b /> The days are from Microsoft. Their real names, in this order: {names.map(({ name }) => name).join(", ")}.
        </figcaption>
      </div>
    </figure>
  );
}

function Line({ good, children }: { good: boolean; children: string }) {
  return (
    <li data-good={good || undefined}>
      <svg viewBox="0 0 30 30" aria-hidden="true" fill="none" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
        <path d={good ? "m5 16 7 8L25 6" : "m6 6 18 18M24 6 6 24"} />
      </svg>
      {children}
      <span className="sr-only">: {good ? "yes" : "no"}</span>
    </li>
  );
}
