import assert from "node:assert/strict";
import { test } from "node:test";
import { latestOnly, once } from "./latest.ts";

const later = (value: string, ms: number) => new Promise<string>((done) => setTimeout(done, ms, value));

test("only the answer to the last question counts, in whatever order they come back", async () => {
  const only = latestOnly();
  const heard: string[] = [];
  const hear = (value: string) => void heard.push(value);
  await Promise.all([only(later("slow", 30), hear), only(later("quick", 5), hear)]);
  assert.deepEqual(heard, ["quick"]);
  await only(later("next", 1), hear);
  assert.deepEqual(heard, ["quick", "next"]);
});

test("knows whether anybody has asked yet", () => {
  const only = latestOnly();
  assert.equal(only.asked(), false);
  void only(later("x", 1), () => {});
  assert.equal(only.asked(), true);
});

test("makes a thing when it is first asked for, and only then", () => {
  let made = 0;
  const key = once(() => ({ number: ++made }));
  assert.equal(made, 0);
  assert.equal(key(), key());
  assert.equal(made, 1);
});
