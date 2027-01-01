import assert from "node:assert/strict";
import { test } from "node:test";
import { latestOnly } from "./latest.ts";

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
