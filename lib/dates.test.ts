import { test } from "node:test";
import assert from "node:assert/strict";
import { formatDate, steamDate } from "./dates.ts";

test("formatDate handles full dates and bare months", () => {
  assert.equal(formatDate("2026-12-22"), "22 Dec 2026");
  assert.equal(formatDate("2026-08"), "Aug 2026");
});

test("steamDate drops the year only when it matches the snapshot year", () => {
  assert.equal(steamDate("2026-12-20", "2026-12-22"), "20 Dec");
  assert.equal(steamDate("2025-08-14", "2026-12-22"), "14 Aug, 2025");
  assert.equal(steamDate("2026-07", "2026-12-22"), "Jul 2026");
});
