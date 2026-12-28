"use client";

import * as React from "react";
import { unlock } from "@/lib/achievements";
import { useBest } from "@/lib/best";
import { sfx } from "@/lib/sound";
import { Console } from "./Console";

const WIDE = 30; // the truck, in percent of the belt
const park = (width: number) => ({ width, left: Math.random() * (100 - width) });

export function ShipIt() {
  const [running, setRunning] = React.useState(false);
  const [truck, setTruck] = React.useState({ width: WIDE, left: 35 });
  const [score, setScore] = React.useState(0);
  const [streak, setStreak] = React.useState(0);
  const [lives, setLives] = React.useState(3);
  const [drop, setDrop] = React.useState<"hit" | "miss" | null>(null);
  const [best, offer] = useBest("cengiz.shipit.best.v1", Math.max);
  const box = React.useRef<HTMLDivElement>(null);
  const belt = React.useRef({ at: 50, way: 1 });

  // The belt runs outside of React. It would be sixty renders a second for one number.
  React.useEffect(() => {
    if (!running || drop) return;
    const speed = Math.min(50 + streak * 7, 170);
    let last = performance.now();
    let frame = requestAnimationFrame(function move(now) {
      const b = belt.current;
      b.at += (b.way * speed * (now - last)) / 1000;
      if (b.at >= 100 || b.at <= 0) {
        b.at = Math.min(100, Math.max(0, b.at));
        b.way = -b.way;
      }
      last = now;
      if (box.current) box.current.style.left = `${b.at}%`;
      frame = requestAnimationFrame(move);
    });
    return () => cancelAnimationFrame(frame);
  }, [running, drop, streak]);

  React.useEffect(() => {
    if (!drop) return;
    const timer = setTimeout(() => {
      setDrop(null);
      if (lives) setTruck(park(Math.max(12, WIDE - streak * 1.6)));
      else setRunning(false);
    }, 420);
    return () => clearTimeout(timer);
  }, [drop, lives, streak]);

  const press = () => {
    if (drop) return;
    if (!running) {
      belt.current = { at: 0, way: 1 };
      setTruck(park(WIDE));
      setScore(0);
      setStreak(0);
      setLives(3);
      setRunning(true);
      unlock("play-reflex");
      return;
    }
    const { at } = belt.current;
    if (at >= truck.left && at <= truck.left + truck.width) {
      setDrop("hit");
      setScore(score + 1 + Math.floor(streak / 3));
      setStreak(streak + 1);
      if (streak + 1 === 5) unlock("reflex-streak");
      sfx.good();
    } else {
      setDrop("miss");
      setStreak(0);
      setLives(lives - 1);
      if (lives === 1) offer(score);
      sfx.over();
    }
  };

  const onKey = React.useEffectEvent((e: KeyboardEvent) => {
    if (e.key !== " " || (e.target as HTMLElement).closest("a, button, dialog")) return;
    e.preventDefault();
    press();
  });
  React.useEffect(() => {
    const listen = (e: KeyboardEvent) => onKey(e);
    addEventListener("keydown", listen);
    return () => removeEventListener("keydown", listen);
  }, []);

  const over = !running && !lives;
  return (
    <Console
      stats={[["Shipped", score], ["Streak", streak], ["Tries left", lives], ["Best", best ?? 0]]}
      news={over ? `The shift is over. ${score} shipped.` : running ? "Wait for the truck." : "The belt is ready."}
      buttons={
        <button type="button" className="btn" onClick={press}>
          {running ? "Drop it" : over ? "Next shift" : "Start"}
        </button>
      }
    >
      <div className="belt">
        <div className="belt-box" ref={box} data-drop={drop ?? undefined}>
          <i />
        </div>
        <div className="belt-truck" style={{ left: `${truck.left}%`, width: `${truck.width}%` }}>
          <i />
          <i />
        </div>
      </div>
    </Console>
  );
}
