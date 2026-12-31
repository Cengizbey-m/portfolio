import { useSyncExternalStore } from "react";
import { boards, type Board } from "@/data/boards";

/** The board the reader picked. The signpost and the practice run show the same one. */
let picked: Board = boards[0];
const watchers = new Set<() => void>();

export function pickBoard(board: Board) {
  picked = board;
  watchers.forEach((watcher) => watcher());
}

export const useBoard = () =>
  useSyncExternalStore(
    (watcher) => {
      watchers.add(watcher);
      return () => watchers.delete(watcher);
    },
    () => picked,
    () => boards[0],
  );
