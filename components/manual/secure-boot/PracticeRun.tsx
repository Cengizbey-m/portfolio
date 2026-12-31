"use client";

import { another, boardOf, makers } from "@/data/boards";
import { setupFor } from "@/lib/bios";
import { sfx } from "@/lib/sound";
import { Practice } from "../Practice";
import { pickBoard, useBoard } from "../board";

/** The second mission: shut the back door, then put the bouncer at the front. */
export function PracticeRun() {
  const board = useBoard();
  return (
    <Practice
      board={board}
      lesson="secure-boot"
      key={board.maker}
      ways={
        <ol className="pc-ways" aria-label={`The two switches, ${board.maker}`}>
          {setupFor(board, "secure-boot").goals.map(({ path, set }) => (
            <li key={path.join()}>
              {path.join(" > ")}: <b>{set}</b>
            </li>
          ))}
        </ol>
      }
      tools={
        <div className="fm-tools" role="group" aria-label="Who made your board?">
          {makers.map((maker) => (
            <button
              type="button"
              key={maker}
              className="btn btn-small btn-line"
              aria-pressed={maker === board.maker}
              onClick={() => {
                pickBoard(boardOf(maker, board.chip));
                sfx.move();
              }}
            >
              {maker}
            </button>
          ))}
        </div>
      }
    >
      {board.maker === another
        ? "The menu is made up, and this time the names in it are, too. On some PCs the second switch isn’t grey but missing until the first one is set."
        : `The menu is made up, the way to the two switches is the one on ${board.maker}. On ${board.maker === "Gigabyte" ? "a real Gigabyte" : "some boards"} the second one isn’t grey but missing until CSM is off.`}
    </Practice>
  );
}
