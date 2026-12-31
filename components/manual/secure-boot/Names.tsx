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
    return "Now Windows brings a loader with a new name on its card, and this BIOS only knows the old ones. The bouncer sends Windows home.";
  if (renewed) return "New names in time. This PC slept through all three days, like most of them.";
  if (!lists)
    return loader
      ? "It starts as if nothing had happened. But the second list doesn't grow any more."
      : "It still starts. It just stays the way it was in October, holes included.";
  return "Three names, all of them good. So far nobody has to do anything.";
}

/** Fig. 2.4: the names on the first list, and the year in which they ran out. */
export function Names() {
  const [day, setDay] = useState(DAYS - 1);
  const [pc, setPc] = useState<Pc>({ renewed: false, reset: false });
  const date = dayOf(day);
  const today = iso(date);
  const now = stateOn(today, pc);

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
                <li key={name} data-out={(out && !pc.renewed) || undefined} data-new={pc.renewed || undefined}>
                  <span>{signs}</span>
                  <b>Microsoft</b>
                  <span>
                    {pc.renewed ? "New since 2023" : `2011 to ${write(new Date(until), { month: "long", day: "numeric" })}, 2026`}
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
