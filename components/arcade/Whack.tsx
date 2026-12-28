"use client";

import * as React from "react";
import { unlock } from "@/lib/achievements";
import { useBest } from "@/lib/best";
import { sfx } from "@/lib/sound";
import { Console } from "./Console";
import { Bug, Feature } from "./labels";

const SECONDS = 30;
const HOLES = 12;

type Guest = { kind: "bug" | "feature"; until: number } | null;
const nobody = (): Guest[] => Array(HOLES).fill(null);

export function Whack() {
  const [holes, setHoles] = React.useState<Guest[]>(nobody);
  const [left, setLeft] = React.useState(0);
  const [score, setScore] = React.useState(0);
  const [streak, setStreak] = React.useState(0);
  const [played, setPlayed] = React.useState(false);
  const [best, offer] = useBest("cengiz.whack.high.v1", Math.max);
  const running = left > 0;

  const visit = React.useEffectEvent(() => {
    const now = performance.now();
    const next = holes.map((guest) => (guest && guest.until < now ? null : guest));
    if (holes.some((guest) => guest?.kind === "bug" && guest.until < now)) setStreak(0); // one got away
    const free = next.flatMap((guest, i) => (guest ? [] : [i]));
    for (let n = 0; n < 2 && next.filter(Boolean).length < 6; n++) {
      const [i] = free.splice(Math.floor(Math.random() * free.length), 1);
      const bug = Math.random() > 0.24;
      next[i] = { kind: bug ? "bug" : "feature", until: now + (bug ? 1050 : 950) + Math.random() * 600 };
    }
    setHoles(next);
  });
  const second = React.useEffectEvent(() => {
    setLeft(left - 1);
    if (left > 1) return;
    setHoles(nobody());
    offer(score);
    if (score >= 30) unlock("whack-30");
    sfx.over();
  });
  React.useEffect(() => {
    if (!running) return;
    const visits = setInterval(() => visit(), 420);
    const seconds = setInterval(() => second(), 1000);
    return () => {
      clearInterval(visits);
      clearInterval(seconds);
    };
  }, [running]);

  const start = () => {
    setHoles(nobody());
    setScore(0);
    setStreak(0);
    setLeft(SECONDS);
    setPlayed(true);
    unlock("play-whack");
  };

  const hit = (i: number) => {
    const guest = holes[i];
    if (!guest) return;
    const bug = guest.kind === "bug";
    setScore(bug ? score + 1 + Math.floor(streak / 3) : Math.max(0, score - 2));
    setStreak(bug ? streak + 1 : 0);
    setHoles(holes.with(i, null));
    if (bug) sfx.good();
    else sfx.over();
  };

  return (
    <Console
      stats={[["Score", score], ["Streak", streak], ["Time", `${left} s`], ["Best", best ?? 0]]}
      news={running ? "Bugs are red. Features come as a present." : played ? `Release day. ${score} ${score === 1 ? "point" : "points"}.` : "Thirty seconds until the release."}
      buttons={
        <button type="button" className="btn" onClick={start}>
          {running ? "Start over" : played ? "Again" : "Start"}
        </button>
      }
    >
      <ul className="holes">
        {holes.map((guest, i) => (
          <li key={i}>
            {/* Pressing down counts, so a fast hand does not miss. A keyboard clicks. */}
            <button type="button" className="hole" disabled={!running} onPointerDown={() => hit(i)} onClick={() => hit(i)} aria-label={guest?.kind ?? "empty"}>
              {guest ? (
                <svg viewBox="-6 -6 92 92" aria-hidden="true">
                  {guest.kind === "bug" ? <Bug /> : <Feature />}
                </svg>
              ) : null}
            </button>
          </li>
        ))}
      </ul>
    </Console>
  );
}
