import { test } from "node:test";
import assert from "node:assert/strict";
import { isDay, skyScript } from "./sky.ts";

// Sunrise and sunset in Toronto, in UTC, checked against sunrise-sunset.org.
const days: [string, string, string][] = [
  ["winter", "2026-12-27T12:50Z", "2026-12-27T21:47Z"],
  ["spring", "2026-03-20T11:20Z", "2026-03-20T23:29Z"],
  ["summer", "2026-06-21T09:36Z", "2026-06-22T01:02Z"],
];
const minutes = (iso: string, by: number) => new Date(Date.parse(iso) + by * 60_000);

for (const [season, sunrise, sunset] of days) {
  test(`the sky over Toronto turns at the right time in ${season}`, () => {
    assert.equal(isDay(minutes(sunrise, -6)), false, "before sunrise");
    assert.equal(isDay(minutes(sunrise, 6)), true, "after sunrise");
    assert.equal(isDay(minutes(sunset, -6)), true, "before sunset");
    assert.equal(isDay(minutes(sunset, 6)), false, "after sunset");
  });
}

/** Runs the script that sits at the top of every page, in a page that is nothing but a class list. */
function open(at: string, stored: string | null) {
  const classes = new Set<string>();
  class Clock extends Date {
    constructor() {
      super(at);
    }
  }
  new Function("document", "localStorage", "Date", skyScript)(
    { documentElement: { classList: { toggle: (name: string, on: boolean) => (on ? classes.add(name) : classes.delete(name)) } } },
    { getItem: () => stored },
    Clock,
  );
  return [...classes];
}

test("a page opens with the sky that Toronto has, and a visitor's own choice beats the sun", () => {
  assert.deepEqual(open("2026-12-27T17:00Z", null), ["light"]);
  assert.deepEqual(open("2026-12-27T04:00Z", null), []);
  assert.deepEqual(open("2026-12-27T17:00Z", "night"), []);
  assert.deepEqual(open("2026-12-27T04:00Z", "day"), ["light"]);
});
