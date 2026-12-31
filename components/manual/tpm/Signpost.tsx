"use client";

import { another, boardOf, chips, keys, makers } from "@/data/boards";
import { sfx } from "@/lib/sound";
import { pickBoard, useBoard } from "../board";

/** The same switch has another name and another place on every board. Pick yours and follow the signs. */
export function Signpost() {
  const board = useBoard();
  const pick = (maker: string, chip: string) => {
    pickBoard(boardOf(maker, chip));
    sfx.move();
  };

  return (
    <figure className="fm-page fm-plate" data-ink="green">
      <div className="fm-stage">
        <ol className="signs" key={board.maker + board.chip}>
          {(board.signs ?? [...board.tpm.path, board.tpm.set]).map((sign) => (
            <li key={sign}>
              <span>{sign}</span>
            </li>
          ))}
        </ol>
      </div>
      <div className="fm-panel">
        <p className="signs-ask">
          Not sure what you have? Press the Windows key and R, type <code>msinfo32</code> and look for BaseBoard Manufacturer and
          Processor.
        </p>
        <div className="fm-tools" role="group" aria-label="Who made your board?">
          {makers.map((maker) => (
            <button
              type="button"
              key={maker}
              className="btn btn-small btn-line"
              aria-pressed={maker === board.maker}
              onClick={() => pick(maker, board.chip)}
            >
              {maker}
            </button>
          ))}
        </div>
        <div className="fm-tools" role="group" aria-label="Who made your processor?">
          {chips.map((chip) => (
            <button
              type="button"
              key={chip}
              className="btn btn-small btn-line"
              aria-pressed={chip === board.chip}
              onClick={() => pick(board.maker, chip)}
            >
              {chip}
            </button>
          ))}
        </div>
        <p className="fm-says" role="status">
          {board.maker === another
            ? "Laptops and ready-made PCs all have menus of their own, so this is what to look out for. The key to get in is often shown under the logo."
            : `${board.maker} with ${board.chip}: press ${keys[board.maker]} while the logo shows, follow the signs, save with F10.`}
        </p>
        <figcaption>
          <b /> Boards differ, even from the same maker. If a sign is missing on yours, look for the word{" "}
          {board.chip === "Intel" ? "PTT" : "fTPM"}, because that is what {board.chip} calls the clerk.
        </figcaption>
      </div>
    </figure>
  );
}
