"use client";

import { useEffect, useState } from "react";
import { letIn, type Guest as AtTheDoor, type Lists, type Look } from "@/lib/door";
import { openBooth, stamp } from "@/lib/seal";
import { latestOnly, once } from "@/lib/latest";
import { sfx } from "@/lib/sound";
import { Bouncer, Boots } from "./Bouncer";
import { Card } from "./Card";
import { Guest, type GuestName } from "./Guest";

const GUESTS = [
  { id: "windows", is: "windows", name: "Windows", file: "loader of Windows", signs: "loader of Windows" },
  { id: "linux", is: "linux", name: "Linux", file: "small helper of Ubuntu", signs: "small helper of Ubuntu" },
  { id: "bare", is: "cheat", name: "Cheat, no card", file: "bootkit", signs: undefined },
  { id: "stolen", is: "cheat", name: "Cheat, stolen card", file: "bootkit", signs: "loader of Windows" },
] as const satisfies { id: string; is: GuestName; name: string; file: string; signs?: string }[];

type Who = (typeof GUESTS)[number];
type Scene = { who: Who; guest: AtTheDoor; look: Look };

/** Opens the office of everybody whose card counts. Their keys are made on the spot and never leave the browser. */
async function hire(): Promise<Lists> {
  return { trusted: { Microsoft: await openBooth(), "The board maker": await openBooth() }, banned: new Set() };
}

async function arrive(who: Who, lists: Lists): Promise<Scene> {
  const guest = { file: who.file, card: who.signs && (await stamp(lists.trusted.Microsoft, who.signs)) };
  return { who, guest, look: await letIn(guest, lists) };
}

function verdictOf({ who, look }: Scene, onDuty: boolean) {
  if (!onDuty)
    return look.enters
      ? "Nobody is at the door, so nobody looks at the card."
      : "Nobody is at the door, so it just walks in. This is what “Secure Boot: Off” means.";
  if (who.id === "windows") return "This card is from Microsoft, and it was signed for exactly this file.";
  if (who.id === "linux") return "This card is from Microsoft as well, so Linux gets in like everybody else.";
  if (who.id === "bare") return "It has no card, so it stays outside. What it wants to do in there doesn’t matter.";
  return "The card is real, but it was signed for the loader of Windows. It doesn’t fit this file.";
}

/** Fig. 2.2: the door, the bouncer and four guests. The cards are checked for real. */
export function Door() {
  const [lists] = useState(() => once(hire));
  const [scene, setScene] = useState<Scene>();
  const [onDuty, setOnDuty] = useState(true);

  const [only] = useState(latestOnly);

  useEffect(() => {
    if (only.asked()) return;
    void only(
      lists().then((hired) => arrive(GUESTS[0], hired)),
      setScene,
    );
  }, [only, lists]);

  function pick(who: Who) {
    void only(
      lists().then((hired) => arrive(who, hired)),
      (next) => {
        setScene(next);
        if (next.look.enters || !onDuty) sfx.good();
        else sfx.over();
      },
    );
  }

  const who = scene?.who ?? GUESTS[0];
  const enters = scene ? scene.look.enters || !onDuty : true;

  return (
    <figure className="fm-page fm-plate" data-ink="tomato">
      <div className="fm-stage">
        <div className="door">
          <svg
            viewBox="0 0 560 440"
            role="img"
            aria-label={`${who.name} ${enters ? "is let in" : "stays outside"}.`}
            stroke="#0f1b2d"
            strokeWidth="5"
            strokeLinejoin="round"
            strokeLinecap="round"
          >
            <path d="M-2000 420h4000" strokeWidth="8" />
            <g fill="none" stroke="#7d1f11" strokeWidth="4">
              <path d="M8 246h54v24H8zM66 246h54v24H66zM36 274h54v24H36zM196 22h54v24h-54zM254 22h54v24h-54zM226 50h54v24h-54zM330 330h54v24h-54z" />
            </g>
            <path d="M400 74h140v346H400z" fill="#0b1522" strokeWidth="9" />
            {enters ? (
              <>
                <path d="M412 86h116v334H412z" fill="#ffd76a" stroke="none" />
                <path d="M528 86 556 66v372l-28-18z" fill="#c8791a" />
              </>
            ) : (
              <>
                <path d="M412 86h116v334H412z" fill="#c8791a" />
                <path d="M432 112h34v40h-34zM474 112h34v40h-34zM432 160h34v40h-34zM474 160h34v40h-34z" fill="#ffd76a" />
                <circle cx="508" cy="262" r="7" fill="#f2b134" strokeWidth="4" />
              </>
            )}
            <path d="M428 28h84l-14 34h-56z" fill="#f2b134" />
            <path d="M470 28V8" />
            <g className="door-guest" data-in={enters || undefined} key={who.id + onDuty}>
              <Guest is={who.is} mouth={enters ? "smile" : "flat"}>
                {scene?.guest.card ? <Card seal={scene.guest.card} /> : null}
              </Guest>
            </g>
            <g transform="translate(150 12)">{onDuty ? <Bouncer pose={enters ? "lets" : "stops"} /> : <Boots />}</g>
          </svg>
          <div className="door-list">
            <b>Cards that count</b>
            <ul>
              {["Microsoft", "The board maker"].map((name) => (
                <li key={name} data-on={(onDuty && scene?.look.by === name) || undefined}>
                  {name}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="fm-panel">
        <div className="fm-tools" role="group" aria-label="Who is next?">
          {GUESTS.map((guest) => (
            <button
              type="button"
              key={guest.id}
              className="btn btn-small btn-line"
              aria-pressed={guest.id === who.id}
              onClick={() => pick(guest)}
            >
              {guest.name}
            </button>
          ))}
        </div>
        <div className="fm-tools">
          <button
            type="button"
            className="btn btn-small"
            onClick={() => {
              setOnDuty(!onDuty);
              sfx.move();
            }}
          >
            {onDuty ? "Send the bouncer home" : "Call the bouncer back"}
          </button>
        </div>
        <p className="fm-says" role="status">
          {scene ? verdictOf(scene, onDuty) : null}
        </p>
        <figcaption>
          <b /> The cards are signed and checked for real, by your browser, a moment ago. Only Microsoft is played by this page.
        </figcaption>
      </div>
    </figure>
  );
}
