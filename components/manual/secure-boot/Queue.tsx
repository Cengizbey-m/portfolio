"use client";

import { useState, type CSSProperties } from "react";
import { sfx } from "@/lib/sound";
import { Guest, type GuestName } from "./Guest";

const ROW: { is: GuestName; name: string }[] = [
  { is: "loader", name: "Loader" },
  { is: "windows", name: "Windows" },
  { is: "drivers", name: "Drivers" },
  { is: "guard", name: "Anti-cheat" },
  { is: "game", name: "Game" },
];
const GUARD = ROW.findIndex(({ is }) => is === "guard");

/** What it means to get up at this place, from the first to the last. */
const PLACES = [
  [
    "Before the loader",
    "This is a bootkit. It is up before Windows, and everybody after it only gets to see what it wants them to see.",
  ],
  [
    "Before Windows",
    "Now the loader came first. But the stranger still starts before Windows, so Windows can’t rely on what it sees.",
  ],
  ["Before the drivers", "Windows was first this time, but the anti-cheat isn’t running yet, so nobody notices."],
  [
    "Before the anti-cheat",
    "One place ahead of the anti-cheat is enough. That is why the one from Valorant starts together with Windows.",
  ],
  ["Before the game", "Too late. The anti-cheat was up first and saw the stranger come in."],
  ["Last", "Everybody else is running already, so it is seen at once."],
];

/** Fig. 2.1: a row of programs in the order they start, and one that doesn't belong there. */
export function Queue() {
  const [place, setPlace] = useState(0);
  const caught = place > GUARD;
  const [when, meaning] = PLACES[place];
  const at = (index: number) => ({ "--at": index < place ? index : index + 1 }) as CSSProperties;

  return (
    <figure className="fm-page fm-plate" data-ink="marigold">
      <div className="fm-stage">
        <div className="row">
          <div
            className="row-people"
            role="img"
            aria-label={`${[...ROW.slice(0, place).map(({ name }) => name), "a stranger", ...ROW.slice(place).map(({ name }) => name)].join(", ")}. Everybody after the stranger wears a blindfold with open eyes painted on it.`}
          >
            <svg className="row-sun" viewBox="0 0 400 200" aria-hidden="true">
              {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((ray) => (
                <path key={ray} d="M194 200 188 0h24l-6 200z" transform={`rotate(${ray * 22.5 - 90} 200 200)`} fill="#ffd76a" />
              ))}
              <circle cx="200" cy="200" r="96" fill="#fffaf0" />
            </svg>
            {ROW.map(({ is, name }, index) => {
              const fooled = index >= place;
              const shouts = is === "guard" && caught;
              return (
                <div key={is} className="row-guest" style={at(index)}>
                  <svg viewBox="8 14 112 164">
                    <Guest
                      is={is}
                      fooled={fooled}
                      mouth={shouts ? "shout" : fooled ? "smile" : "flat"}
                      eyes={shouts ? [5, 0] : undefined}
                    />
                  </svg>
                  <span>{name}</span>
                </div>
              );
            })}
            <div className="row-guest" style={{ "--at": place } as CSSProperties}>
              <svg viewBox="8 14 112 164">
                <Guest is="cheat" />
              </svg>
              <span>Stranger</span>
            </div>
            <p className="row-bubble" style={at(GUARD)}>
              {caught ? "You there. Out!" : "All quiet here."}
            </p>
          </div>
          <label className="fm-slide">
            <span className="sr-only">When does the stranger get up?</span>
            <input
              type="range"
              min={0}
              max={ROW.length}
              value={place}
              aria-valuetext={when}
              onChange={(event) => {
                setPlace(Number(event.target.value));
                sfx.move();
              }}
            />
          </label>
        </div>
      </div>
      <div className="fm-panel">
        <p className="fm-says" role="status">
          {meaning}
        </p>
        <figcaption>
          <b /> Real PCs start more than five programs, but the rule is the same one: whoever comes later sees only what the ones
          before let it see.
        </figcaption>
      </div>
    </figure>
  );
}
