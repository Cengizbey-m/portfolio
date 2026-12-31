import assert from "node:assert/strict";
import { test } from "node:test";
import { names, stateOn } from "./names.ts";

const old = { renewed: false, reset: false };
const renewed = { renewed: true, reset: false };

test("before the summer of 2026 nothing is different", () => {
  assert.deepEqual(stateOn("2026-06-24", old), { starts: true, lists: true, loader: true });
});

test("a PC without the new names still starts, but the post stops coming", () => {
  assert.deepEqual(stateOn("2026-06-25", old), { starts: true, lists: false, loader: true });
  assert.deepEqual(stateOn("2026-10-20", old), { starts: true, lists: false, loader: false });
});

test("a PC with the new names does not notice any of the three days", () => {
  for (const { until } of names)
    assert.deepEqual(stateOn(until.replace(/\d+$/, "30"), renewed), { starts: true, lists: true, loader: true });
});

test("the trap: new loader, and a BIOS that has never heard of the new names", () => {
  assert.equal(stateOn("2026-12-31", { renewed: true, reset: true }).starts, false);
  assert.equal(stateOn("2026-12-31", { renewed: false, reset: true }).starts, true);
});
