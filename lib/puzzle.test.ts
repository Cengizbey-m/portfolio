import { test } from "node:test";
import assert from "node:assert/strict";
import { isSolved, shuffled, slide, solved } from "./puzzle.ts";

/** The textbook check: count the pairs that are the wrong way round, and look at the row of the gap. */
function canBeSolved(board: number[], n: number) {
  const gap = n * n - 1;
  const tiles = board.filter((t) => t !== gap);
  let wrong = 0;
  for (let i = 0; i < tiles.length; i++) for (let j = i + 1; j < tiles.length; j++) if (tiles[i] > tiles[j]) wrong++;
  const rowFromBelow = n - Math.floor(board.indexOf(gap) / n);
  return n % 2 ? wrong % 2 === 0 : (wrong + rowFromBelow) % 2 === 1;
}

test("every shuffle can be solved, and none arrives solved", () => {
  for (const n of [3, 4, 5]) {
    for (let i = 0; i < 200; i++) {
      const board = shuffled(n);
      assert.deepEqual([...board].sort((a, b) => a - b), solved(n), "no tile is lost");
      assert.ok(canBeSolved(board, n), `${n}: ${board}`);
      assert.ok(!isSolved(board));
    }
  }
});

test("only a tile next to the gap moves", () => {
  const board = solved(3); // the gap is at 8, in the corner
  assert.equal(slide(board, 0), null);
  assert.equal(slide(board, 6), null);
  assert.deepEqual(slide(board, 7), [0, 1, 2, 3, 4, 5, 6, 8, 7]);
  assert.deepEqual(slide(board, 5), [0, 1, 2, 3, 4, 8, 6, 7, 5]);
});

test("the end of one row is not next to the start of the next", () => {
  const board = [0, 1, 2, 8, 3, 4, 5, 6, 7]; // the gap is first in the second row
  assert.equal(slide(board, 2), null);
});
