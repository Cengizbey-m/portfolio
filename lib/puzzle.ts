/** A board lists which tile lies on which square. The highest number is the gap. */
export type Board = number[];

export const solved = (n: number): Board => Array.from({ length: n * n }, (_, i) => i);
export const isSolved = (board: Board) => board.every((tile, i) => tile === i);

/** Moves the tile on square `at` into the gap, or returns null if the gap is not next to it. */
export function slide(board: Board, at: number): Board | null {
  const n = Math.sqrt(board.length);
  const gap = board.indexOf(board.length - 1);
  const across = Math.abs((at % n) - (gap % n));
  const down = Math.abs(Math.floor(at / n) - Math.floor(gap / n));
  if (across + down !== 1) return null;
  const next = [...board];
  [next[at], next[gap]] = [next[gap], next[at]];
  return next;
}

/** Walks the gap around at random. Half of all random orders could never be solved, these always can. */
export function shuffled(n: number): Board {
  let board = solved(n);
  for (let moves = n * n * 40; moves > 0 || isSolved(board); ) {
    const next = slide(board, Math.floor(Math.random() * board.length));
    if (!next) continue;
    board = next;
    moves--;
  }
  return board;
}
