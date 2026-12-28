"use client";

import * as React from "react";
import { cover, projects } from "@/data/projects";
import { unlock } from "@/lib/achievements";
import { useBest } from "@/lib/best";
import { confetti } from "@/lib/confetti";
import { isSolved, shuffled, slide, solved } from "@/lib/puzzle";
import { sfx } from "@/lib/sound";
import { Console } from "./Console";

const SIZES = [3, 4, 5];
const SIDE = 900;

/** Cuts a square out of the middle of a photo. On a cover the drawing sits higher, inside a frame. */
async function square(file: Blob, isCover = false): Promise<string> {
  const picture = await createImageBitmap(file);
  const { width, height } = picture;
  const side = Math.min(width, height) * (isCover ? 0.92 : 1);
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = SIDE;
  canvas.getContext("2d")?.drawImage(picture, (width - side) / 2, isCover ? width * 0.11 : (height - side) / 2, side, side, 0, 0, SIDE, SIDE);
  const cut = await new Promise<Blob | null>((done) => canvas.toBlob(done, "image/webp", 0.9));
  if (!cut) throw new Error("no picture");
  return URL.createObjectURL(cut);
}

export function Puzzle() {
  const [n, setN] = React.useState(3);
  const [board, setBoard] = React.useState(() => solved(3));
  const [state, setState] = React.useState<"ready" | "running" | "won">("ready");
  const [moves, setMoves] = React.useState(0);
  const [picture, setPicture] = React.useState<string | null>(null);
  const [turn, setTurn] = React.useState(2); // Cited first: an owl is easy to put together
  const [peek, setPeek] = React.useState(false);
  const [problem, setProblem] = React.useState("");
  const [best, offer] = useBest(`cengiz.puzzle.best.${n}`, Math.min);
  const file = React.useRef<HTMLInputElement>(null);

  // A cover, unless there is a photo.
  React.useEffect(() => {
    let left = false;
    const load = async () => {
      const answer = await fetch(cover(projects[turn].slug).src.replace("-640", "-960"));
      const url = await square(await answer.blob(), true);
      if (left) URL.revokeObjectURL(url);
      else setPicture(url);
    };
    load().catch(() => setProblem("The picture did not load, so the tiles have numbers."));
    return () => {
      left = true;
    };
  }, [turn]);
  React.useEffect(() => () => void (picture && URL.revokeObjectURL(picture)), [picture]);

  const start = (size: number) => {
    setN(size);
    setBoard(shuffled(size));
    setMoves(0);
    setPeek(false);
    setState("running");
    unlock("play-puzzle");
    sfx.move();
  };

  const push = (at: number) => {
    const next = state === "running" ? slide(board, at) : null;
    if (!next) return;
    setBoard(next);
    setMoves(moves + 1);
    sfx.move();
    if (!isSolved(next)) return;
    setState("won");
    offer(moves + 1);
    unlock("puzzle-solved");
    if (n > 3) unlock("puzzle-hard");
    confetti();
  };

  const onKey = React.useEffectEvent((e: KeyboardEvent) => {
    const from = { ArrowUp: n, ArrowDown: -n, ArrowLeft: 1, ArrowRight: -1 }[e.key];
    if (!from || state !== "running") return;
    e.preventDefault();
    push(board.indexOf(n * n - 1) + from);
  });
  React.useEffect(() => {
    const listen = (e: KeyboardEvent) => onKey(e);
    addEventListener("keydown", listen);
    return () => removeEventListener("keydown", listen);
  }, []);

  const upload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const photo = e.target.files?.[0];
    e.target.value = "";
    if (!photo) return;
    try {
      setPicture(await square(photo));
      setProblem("");
      start(n);
    } catch {
      setProblem("That file is not a picture this browser can read.");
    }
  };

  const whole = peek || state !== "running";
  const shown = whole ? solved(n) : board;
  return (
    <Console
      stats={[["Moves", moves], ["Size", `${n} by ${n}`], ["Best", best ?? "none yet"]]}
      news={problem || { ready: "Pick a size.", running: "One tile is missing.", won: `Whole again after ${moves} moves.` }[state]}
      buttons={
        <>
          {SIZES.map((size) => (
            <button key={size} type="button" className="btn btn-small" onClick={() => start(size)}>
              <span className="sr-only">Shuffle </span>
              {size} x {size}
            </button>
          ))}
          <button type="button" className="btn btn-small" disabled={state !== "running"} aria-pressed={peek} onClick={() => setPeek(!peek)}>
            Peek
          </button>
          <button
            type="button"
            className="btn btn-small"
            onClick={() => {
              setTurn((turn + 1) % projects.length);
              setState("ready");
            }}
          >
            Next cover
          </button>
          <button type="button" className="btn btn-small" onClick={() => file.current?.click()}>
            Your photo
          </button>
          <input ref={file} type="file" accept="image/*" hidden onChange={upload} />
        </>
      }
    >
      <div className="tiles" style={{ "--n": n } as React.CSSProperties}>
        {shown.map((tile, at) => {
          const gap = !whole && tile === n * n - 1;
          return (
            <button
              key={tile}
              type="button"
              disabled={state !== "running" || peek}
              aria-label={gap ? "The gap" : `Tile ${tile + 1}`}
              data-gap={gap || undefined}
              onClick={() => push(at)}
              style={
                gap || !picture
                  ? undefined
                  : {
                      backgroundImage: `url(${picture})`,
                      backgroundPosition: `${((tile % n) / (n - 1)) * 100}% ${(Math.floor(tile / n) / (n - 1)) * 100}%`,
                    }
              }
            >
              {picture || gap ? null : tile + 1}
            </button>
          );
        })}
      </div>
    </Console>
  );
}
