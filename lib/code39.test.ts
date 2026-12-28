import { test } from "node:test";
import assert from "node:assert/strict";
import { code39 } from "./code39.ts";

test("a letter becomes nine bars, three of them wide", () => {
  // The published pattern of "A": wide narrow narrow narrow narrow wide narrow narrow wide.
  const [, a] = code39("A").split(" ");
  assert.equal(a, "wnnnnwnnw");
});

test("a word stands between two stars, and every sign has exactly three wide bars", () => {
  const signs = code39("CITED-3").split(" ");
  assert.equal(signs.length, 9);
  assert.equal(signs[0], "nwnnwnwnn");
  assert.equal(signs.at(-1), signs[0]);
  for (const sign of signs) assert.equal([...sign].filter((bar) => bar === "w").length, 3, sign);
  assert.equal(new Set(signs).size, 8, "different signs look different");
});

test("small letters are printed as capitals, and a sign that Code 39 does not know is an error", () => {
  assert.equal(code39("bloom"), code39("BLOOM"));
  assert.throws(() => code39("é"), /é/i);
});
