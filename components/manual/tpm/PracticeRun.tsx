"use client";

import { Practice } from "../Practice";
import { useBoard } from "../board";

/** The first mission: switch the TPM on, on the board that was picked at the signpost. */
export function PracticeRun() {
  const board = useBoard();
  return (
    <Practice board={board} lesson="tpm" key={board.maker + board.chip}>
      The menu is made up, the way to the switch is not. It is the one from the signs, for {board.maker} with {board.chip}.
    </Practice>
  );
}
