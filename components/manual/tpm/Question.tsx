"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { latestOnly } from "@/lib/latest";
import { judge, nameOf, newNumber, reply, type Answer, type Verdict } from "@/lib/question";
import { openBooth, sealPath, type Booth } from "@/lib/seal";
import { sfx } from "@/lib/sound";
import { StampingArm } from "./StampingArm";
import { mix, TINS, type Mixed } from "./tins";

const EVENINGS = [
  { id: "normal", name: "Normal evening", paper: "The clerk stamps it." },
  { id: "cheat", name: "Cheat starts first", paper: "The clerk writes what is in the bucket." },
  { id: "old", name: "Old answer", paper: "The cheat has a paper from last night." },
  { id: "paint", name: "Cheat paints over it", paper: "The cheat puts the right colour on top." },
  { id: "banned", name: "Banned, new account", paper: "New name, new password. Same clerk." },
] as const;

type Evening = (typeof EVENINGS)[number];

type Scene = { evening: Evening; number: string; booth: string; answer: Answer; paint: Mixed; verdict: Verdict };

/** One evening from the button to the verdict. Only the script is written down, the outcome is worked out. */
async function play(evening: Evening, clerk: Booth): Promise<Scene> {
  const { id } = evening;
  const number = newNumber();
  const clean = await mix(TINS.map(() => false));
  const today = id === "cheat" || id === "paint" ? await mix(TINS.map((_, i) => i === 1)) : clean;
  const honest = await reply(clerk, id === "old" ? newNumber() : number, today.name);
  const answer = id === "paint" ? { ...honest, colour: clean.name } : honest;
  const booth = await nameOf(clerk);
  const verdict = await judge(clerk, answer, { number, colour: clean.name, thrownOut: id === "banned" ? [booth] : [] });
  return { evening, number, booth, answer, paint: id === "paint" ? clean : today, verdict };
}

/** What the server says, and what it means. The first thing that is wrong decides. */
function endOf({ stamp, known, number, colour }: Verdict) {
  if (!stamp)
    return [
      "Nice painting. No.",
      "The cheat runs on your PC, so it can write whatever it likes on the paper. What it can’t get is a stamp that fits the new colour.",
    ];
  if (known)
    return [
      "I know this stamp. Goodbye.",
      "The new account doesn’t help, because the clerk is still the one who was thrown out in May.",
    ];
  if (!number)
    return [
      "I heard that one last night.",
      "It is a real answer, and last night it was even true. That is why the server sends a new number every time.",
    ];
  if (!colour)
    return [
      "Something got up before Windows. Not tonight.",
      "The cheat has left itself off the list. But its paint is in the bucket, so the colour of the list isn’t the one on the paper.",
    ];
  return ["Come in. Have fun.", "All of this takes a moment, and the only thing you see of it is that the game starts."];
}

export function Question() {
  const booth = useRef<Promise<Booth>>(undefined);
  const [{ scene, run }, setStrip] = useState<{ scene?: Scene; run: number }>({ run: 0 });

  const [only] = useState(latestOnly);

  useEffect(() => {
    booth.current ??= openBooth();
    void only(
      booth.current.then((clerk) => play(EVENINGS[0], clerk)),
      (scene) => setStrip({ scene, run: 0 }),
    );
  }, [only]);

  function pick(evening: Evening) {
    sfx.move();
    void only(
      booth.current!.then((clerk) => play(evening, clerk)),
      (scene) => setStrip((last) => ({ scene, run: last.run + 1 })),
    );
  }

  const verdict = scene?.verdict;
  const [answer, meaning] = verdict ? endOf(verdict) : ["", ""];
  const good = verdict ? verdict.stamp && !verdict.known && verdict.number && verdict.colour : true;

  return (
    <figure className="fm-page fm-plate" data-ink="marigold">
      <div className="fm-stage">
        <div className="evening">
          <div className="fm-tools" role="group" aria-label="Pick an evening">
            {EVENINGS.map((evening) => (
              <button
                type="button"
                key={evening.id}
                className="btn btn-small btn-line"
                aria-pressed={scene?.evening.id === evening.id}
                onClick={() => pick(evening)}
              >
                {evening.name}
              </button>
            ))}
          </div>
          <ol className={run ? "strip moves" : "strip"} key={run}>
            <Panel says="You press Play." tone="#6fbde4">
              <Server mood="asks" />
              <p className="strip-bubble">
                Prove it. Put <code>{scene?.number ?? "a number"}</code> on your paper.
              </p>
            </Panel>
            <Panel says={scene?.evening.paper ?? EVENINGS[0].paper} tone="#0f6c74">
              <div className="strip-paper">
                <span>
                  Booth <code>{scene?.booth}</code>
                </span>
                <span>
                  Number <code>{scene?.answer.number}</code>
                </span>
                <span>
                  Colour <code>{scene?.answer.colour}</code>
                </span>
                <i style={{ "--mix": scene?.paint.after.at(-1) } as CSSProperties} />
                {scene ? (
                  <svg className="strip-seal" viewBox="-50 -50 100 100" aria-hidden="true">
                    <path d={sealPath(scene.answer.seal, 48)} />
                    <circle r="25" />
                  </svg>
                ) : null}
              </div>
              {scene?.evening.id === "paint" ? (
                <Brush mix={scene.paint.after.at(-1)!} />
              ) : scene?.evening.id === "old" ? null : (
                <Stamping />
              )}
            </Panel>
            <Panel says="The server checks it." tone="#f7ecd6">
              <ul className="strip-checks">
                <Check good={!verdict || (verdict.stamp && !verdict.known)}>
                  {!verdict || verdict.stamp
                    ? verdict?.known
                      ? "Real stamp, thrown out in May"
                      : "The stamp is real"
                    : "The stamp doesn’t fit"}
                </Check>
                <Check good={!verdict || verdict.number}>
                  {!verdict || verdict.number ? "It is tonight’s number" : "The number is an old one"}
                </Check>
                <Check good={!verdict || verdict.colour}>
                  {!verdict || verdict.colour ? "The colour fits the list" : "The list gives another colour"}
                </Check>
              </ul>
            </Panel>
            <Panel says="Then it decides." tone={good ? "#0e4f3f" : "#a92f1d"}>
              <Server mood={good ? "glad" : "cross"} />
              <p className="strip-bubble">{answer}</p>
            </Panel>
          </ol>
        </div>
      </div>
      <div className="fm-panel">
        <p className="fm-says" role="status">
          {meaning}
        </p>
        <figcaption>
          <b /> Number, stamp and all three checks are real, made by your browser. A real server also wants a certificate from
          whoever made the TPM, because otherwise anybody could build a clerk of their own.
        </figcaption>
      </div>
    </figure>
  );
}

function Panel({ says, tone, children }: { says: string; tone: string; children: ReactNode }) {
  return (
    <li style={{ "--tone": tone } as CSSProperties}>
      <p className="strip-says">{says}</p>
      {children}
    </li>
  );
}

function Check({ good, children }: { good: boolean; children: ReactNode }) {
  return (
    <li>
      <svg viewBox="0 0 44 40" aria-hidden="true" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 8h26v26H4z" stroke="#0f1b2d" strokeWidth="4" fill="#fffaf0" />
        <path d={good ? "m9 19 9 10L38 4" : "m8 11 19 19M29 9 7 32"} stroke={good ? "#0e6b4f" : "#e5482d"} strokeWidth="7" />
      </svg>
      {children}
    </li>
  );
}

/** The game server: a cabinet full of lights that has to judge people it can't see. */
function Server({ mood }: { mood: "asks" | "glad" | "cross" }) {
  return (
    <svg
      className={`strip-server ${mood}`}
      viewBox="0 0 160 200"
      aria-hidden="true"
      stroke="#0f1b2d"
      strokeWidth="5"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <path d="M12 26h136v190H12z" fill="#8fa3b5" />
      <path d="M12 26h18v190H12z" fill="#6f8598" />
      <rect x="40" y="38" width="98" height="66" rx="7" fill="#0f1b2d" />
      {mood === "glad" ? (
        <path d="M54 76c4-14 20-14 24 0M100 76c4-14 20-14 24 0" fill="none" stroke="#f7ecd6" strokeWidth="7" />
      ) : (
        <>
          <g fill="#f7ecd6" stroke="none">
            <circle cx="66" cy="72" r="15" />
            <circle cx="112" cy="72" r="15" />
          </g>
          <g fill="#0f1b2d" stroke="none">
            <circle cx={mood === "asks" ? 71 : 68} cy="74" r="6" />
            <circle cx={mood === "asks" ? 117 : 110} cy="74" r="6" />
          </g>
          {mood === "asks" ? (
            <path d="M54 50q12-7 24-1M100 47q12-8 24 2" fill="none" stroke="#f2b134" strokeWidth="6" />
          ) : (
            <path d="m48 50 32 14M130 50 98 64" fill="none" stroke="#e5482d" strokeWidth="9" />
          )}
        </>
      )}
      <rect x="44" y="116" width="90" height="13" rx="6" fill="#0f1b2d" stroke="none" />
      {mood === "asks" ? null : (
        <>
          <path d="M56 122h66v50l-11-7-11 7-11-7-11 7-11-7-11 7z" fill="#fffaf0" strokeWidth="4" />
          <path d="M66 135h30M66 146h22" strokeWidth="4" />
          <path d="M44 122h90" strokeWidth="7" />
        </>
      )}
      <g fill="#5b7186" strokeWidth="4">
        <path d="M40 180h98v16H40z" />
        {mood === "asks" ? <path d="M40 146h98v16H40z" /> : null}
      </g>
      <g stroke="none">
        <circle cx="52" cy="188" r="4" fill="#f2b134" />
        <circle cx="66" cy="188" r="4" fill="#8fd6b0" />
        <circle cx="80" cy="188" r="4" fill="#8fd6b0" />
        {mood === "asks" ? (
          <>
            <circle cx="52" cy="154" r="4" fill="#8fd6b0" />
            <circle cx="66" cy="154" r="4" fill="#e5482d" />
          </>
        ) : null}
      </g>
    </svg>
  );
}

function Stamping() {
  return (
    <svg className="strip-arm" viewBox="282 160 116 142" aria-hidden="true">
      <StampingArm />
    </svg>
  );
}

/** Comes from below and only covers the colour it changes. */
function Brush({ mix }: { mix: string }) {
  return (
    <svg
      className="strip-brush"
      viewBox="0 0 120 110"
      aria-hidden="true"
      stroke="#0f1b2d"
      strokeWidth="5"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <path d="M58 52 8 104c-6 6 6 18 12 12L70 64z" fill="#c8791a" />
      <path d="m54 48 8-10 22 20-10 8z" fill="#8fa3b5" />
      <path d="M62 38c-2-12 8-24 22-26 12-2 20-6 30-10-2 12-6 20-8 32-2 14-12 24-22 24z" fill={mix} />
    </svg>
  );
}
