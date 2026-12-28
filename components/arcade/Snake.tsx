"use client";

import * as React from "react";
import { unlock } from "@/lib/achievements";
import { useBest } from "@/lib/best";
import { sfx } from "@/lib/sound";
import { Console } from "./Console";

const COLS = 24;
const ROWS = 16;
const CELL = 20;

type Cell = { x: number; y: number };
type Way = "up" | "down" | "left" | "right";
type Game = { snake: Cell[]; way: Way; next: Way; food: Cell };

const STEP: Record<Way, Cell> = { up: { x: 0, y: -1 }, down: { x: 0, y: 1 }, left: { x: -1, y: 0 }, right: { x: 1, y: 0 } };
const BACK: Record<Way, Way> = { up: "down", down: "up", left: "right", right: "left" };
const KEYS: Record<string, Way> = {
  ArrowUp: "up", ArrowDown: "down", ArrowLeft: "left", ArrowRight: "right", w: "up", s: "down", a: "left", d: "right",
};
const MESSAGES = ["fix: typo", "feat: ship it", "refactor", "wip", "chore", "docs", "test", "perf", "lint", "fix: fix"];

const same = (a: Cell, b: Cell) => a.x === b.x && a.y === b.y;
const newGame = (): Game => ({
  snake: [{ x: 10, y: 8 }, { x: 9, y: 8 }, { x: 8, y: 8 }, { x: 7, y: 8 }],
  way: "right",
  next: "right",
  food: { x: 16, y: 8 },
});

function placeFood(snake: Cell[]): Cell {
  for (;;) {
    const cell = { x: Math.floor(Math.random() * COLS), y: Math.floor(Math.random() * ROWS) };
    if (!snake.some((s) => same(s, cell))) return cell;
  }
}

/** The snake is drawn the way git draws a history: a line, and a dot for every commit. */
function draw(canvas: HTMLCanvasElement | null, { snake, food, way }: Game) {
  const c = canvas?.getContext("2d");
  if (!c) return;
  const mid = ({ x, y }: Cell) => [x * CELL + CELL / 2, y * CELL + CELL / 2] as const;
  const dot = (at: readonly [number, number], r: number, fill: string) => {
    c.beginPath();
    c.arc(at[0], at[1], r, 0, Math.PI * 2);
    c.fillStyle = fill;
    c.fill();
  };
  c.setTransform(2, 0, 0, 2, 0, 0);
  c.fillStyle = "#0f1b2d";
  c.fillRect(0, 0, COLS * CELL, ROWS * CELL);
  for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) dot(mid({ x, y }), 1, "#2b415c");
  dot(mid(food), 8, "#f2b134");
  dot(mid(food), 3, "#0f1b2d");
  c.beginPath();
  snake.forEach((s) => c.lineTo(...mid(s)));
  c.lineWidth = 9;
  c.lineJoin = c.lineCap = "round";
  c.strokeStyle = "#5fa05a";
  c.stroke();
  snake.slice(1).forEach((s) => dot(mid(s), 6.5, "#f7ecd6"));
  const [hx, hy] = mid(snake[0]);
  dot([hx, hy], 10, "#e5482d");
  const { x, y } = STEP[way];
  for (const side of [-4, 4]) dot([hx + x * 4 + y * side, hy + y * 4 + x * side], 2.2, "#f7ecd6");
}

export function Snake() {
  const canvas = React.useRef<HTMLCanvasElement>(null);
  const game = React.useRef<Game>(newGame());
  const [state, setState] = React.useState<"ready" | "running" | "paused" | "over">("ready");
  const [score, setScore] = React.useState(0);
  const [message, setMessage] = React.useState(MESSAGES[0]);
  const [best, offer] = useBest("cengiz.snake.high.v1", Math.max);

  React.useEffect(() => draw(canvas.current, game.current), []);

  const tick = React.useEffectEvent(() => {
    const g = game.current;
    g.way = g.next;
    const head = { x: g.snake[0].x + STEP[g.way].x, y: g.snake[0].y + STEP[g.way].y };
    if (head.x < 0 || head.x >= COLS || head.y < 0 || head.y >= ROWS || g.snake.slice(0, -1).some((s) => same(s, head))) {
      setState("over");
      sfx.over();
      offer(score);
      return;
    }
    g.snake.unshift(head);
    if (same(head, g.food)) {
      setScore(score + 1);
      if (score + 1 === 50) unlock("snake-score-50");
      setMessage(MESSAGES[Math.floor(Math.random() * MESSAGES.length)]);
      g.food = placeFood(g.snake);
      sfx.good();
    } else g.snake.pop();
    draw(canvas.current, g);
  });

  React.useEffect(() => {
    if (state !== "running") return;
    const clock = setInterval(() => tick(), 115);
    return () => clearInterval(clock);
  }, [state]);

  const turn = (way: Way) => {
    if (way !== BACK[game.current.way]) game.current.next = way;
  };

  const press = () => {
    if (state === "running") return setState("paused");
    if (state !== "paused") {
      game.current = newGame();
      setScore(0);
      unlock("play-snake");
    }
    setState("running");
  };

  const onKey = React.useEffectEvent((e: KeyboardEvent) => {
    const way = KEYS[e.key.length === 1 ? e.key.toLowerCase() : e.key];
    if (way && state === "running") {
      e.preventDefault(); // or the page would scroll along
      turn(way);
    } else if (e.key === " " && !(e.target as HTMLElement).closest("a, button, dialog")) {
      e.preventDefault();
      press();
    }
  });
  React.useEffect(() => {
    const listen = (e: KeyboardEvent) => onKey(e);
    addEventListener("keydown", listen);
    return () => removeEventListener("keydown", listen);
  }, []);

  return (
    <Console
      stats={[["Commits", score], ["Best", best ?? 0], ["Last one", message]]}
      news={{ ready: "Ready when you are.", running: "Running.", paused: "Paused.", over: `Merge conflict after ${score} ${score === 1 ? "commit" : "commits"}.` }[state]}
      buttons={
        <button type="button" className="btn" onClick={press}>
          {{ ready: "Start", running: "Pause", paused: "Go on", over: "Again" }[state]}
        </button>
      }
      pad={
        <div className="cross">
          {(["up", "left", "right", "down"] as const).map((way) => (
            <button key={way} type="button" aria-label={way} data-way={way} onPointerDown={() => turn(way)} onClick={() => turn(way)} />
          ))}
        </div>
      }
    >
      <canvas ref={canvas} width={COLS * CELL * 2} height={ROWS * CELL * 2} className="block w-full" role="img" aria-label="The playing field" />
    </Console>
  );
}
