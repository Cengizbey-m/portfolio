import { test } from "node:test";
import assert from "node:assert/strict";
import { formatDate, monthLong } from "./dates.ts";

test("formatDate handles full dates and bare months", () => {
  assert.equal(formatDate("2026-12-02"), "2 Dec 2026");
  assert.equal(formatDate("2026-08"), "Aug 2026");
});

test("months count from zero", () => {
  assert.equal(monthLong(0), "January");
});
