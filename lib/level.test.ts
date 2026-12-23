import { test } from "node:test";
import assert from "node:assert/strict";
import { levelColor, levelFromXp, xpForLevelUp } from "./level.ts";

test("each band of ten levels costs 100 XP more than the last", () => {
  assert.equal(xpForLevelUp(0), 100);
  assert.equal(xpForLevelUp(9), 100);
  assert.equal(xpForLevelUp(10), 200);
  assert.equal(xpForLevelUp(20), 300);
});

test("levels land exactly on the band edges", () => {
  assert.deepEqual(levelFromXp(0), { level: 0, intoLevel: 0, toNext: 100 });
  assert.deepEqual(levelFromXp(99), { level: 0, intoLevel: 99, toNext: 1 });
  assert.deepEqual(levelFromXp(1000), { level: 10, intoLevel: 0, toNext: 200 });
  assert.deepEqual(levelFromXp(3000), { level: 20, intoLevel: 0, toNext: 300 });
});

test("the profile's 3350 XP is level 21 with 250 XP to go", () => {
  assert.deepEqual(levelFromXp(3350), { level: 21, intoLevel: 50, toNext: 250 });
});

test("the badge colour follows the tens digit", () => {
  assert.equal(levelColor(5), "#9b9b9b");
  assert.equal(levelColor(21), "#d95b43");
  assert.equal(levelColor(250), "#997c52");
});
