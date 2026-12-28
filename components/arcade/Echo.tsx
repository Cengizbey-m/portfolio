"use client";

import * as React from "react";
import { unlock } from "@/lib/achievements";
import { useBest } from "@/lib/best";
import { sfx } from "@/lib/sound";
import { Console } from "./Console";

const PADS = [
  { name: "Red", ink: "#e5482d", tone: 330 },
  { name: "Yellow", ink: "#f2b134", tone: 415 },
  { name: "Green", ink: "#5fa05a", tone: 523 },
  { name: "Blue", ink: "#6fbde4", tone: 659 },
];
const packet = () => Math.floor(Math.random() * PADS.length);
const wait = (ms: number, stop: AbortSignal) =>
  new Promise<void>((go, fail) => {
    const timer = setTimeout(go, ms);
    stop.addEventListener("abort", () => (clearTimeout(timer), fail(stop.reason)), { once: true });
  });

export function Echo() {
  const [line, setLine] = React.useState<number[]>([]);
  const [state, setState] = React.useState<"ready" | "sending" | "listening" | "over">("ready");
  const [lit, setLit] = React.useState<number | null>(null);
  const [got, setGot] = React.useState(0);
  const [best, offer] = useBest("cengiz.packetecho.best.v1", Math.max);

  // Play the whole line, then listen.
  React.useEffect(() => {
    if (state !== "sending") return;
    const stop = new AbortController();
    const send = async () => {
      const pace = Math.max(340, 620 - line.length * 20);
      await wait(700, stop.signal);
      for (const pad of line) {
        setLit(pad);
        sfx.tone(PADS[pad].tone);
        await wait(pace * 0.65, stop.signal);
        setLit(null);
        await wait(pace * 0.35, stop.signal);
      }
      setGot(0);
      setState("listening");
    };
    send().catch(() => {}); // stopped
    return () => stop.abort();
  }, [state, line]);

  React.useEffect(() => {
    if (state !== "listening" || lit === null) return;
    const timer = setTimeout(() => setLit(null), 180);
    return () => clearTimeout(timer);
  }, [state, lit]);

  const start = () => {
    setLit(null);
    setLine([packet()]);
    setState("sending");
    unlock("play-echo");
  };

  const answer = (pad: number) => {
    if (state !== "listening") return;
    if (line[got] !== pad) {
      setState("over");
      sfx.over();
      return;
    }
    sfx.tone(PADS[pad].tone);
    setLit(pad);
    setGot(got + 1);
    if (got + 1 < line.length) return;
    offer(line.length);
    if (line.length === 8) unlock("echo-master");
    setLit(null);
    setLine([...line, packet()]);
    setState("sending");
  };

  return (
    <Console
      stats={[["Packets", line.length], ["Best", best ?? 0]]}
      news={{ ready: "Four pads, one sequence.", sending: "Watch.", listening: "Your turn.", over: `Packet lost. You got to ${line.length}.` }[state]}
      buttons={
        <button type="button" className="btn" onClick={start}>
          {state === "ready" ? "Start" : state === "over" ? "Again" : "Start over"}
        </button>
      }
    >
      <div className="pads">
        {PADS.map(({ name, ink }, i) => (
          <button key={name} type="button" aria-label={name} data-lit={lit === i || undefined} aria-disabled={state !== "listening"} onClick={() => answer(i)} style={{ "--pad": ink } as React.CSSProperties} />
        ))}
      </div>
    </Console>
  );
}
