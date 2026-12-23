import { test } from "node:test";
import assert from "node:assert/strict";
import activity from "../data/activity.json" with { type: "json" };

// data/activity.json is written by scripts/snapshot-activity.mjs from git
// history, and Recent Activity, the badges and Year in Code all read it. These
// checks keep its totals consistent with each other, so a hand edit or a bad
// merge fails CI instead of showing up on the profile.

const { year, projects } = activity;
const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0);

test("the months add up to the year's commit count", () => {
  assert.equal(sum(year.months.map((m) => m.commits)), year.commits);
});

test("the split by project adds up to the year's commit count", () => {
  assert.equal(sum(Object.values(year.perProject)), year.commits);
});

test("each project's months add up to its own count, inside the repo's total", () => {
  for (const [slug, p] of Object.entries(projects)) {
    assert.equal(sum(Object.values(p.byMonth)), p.commits, slug);
    assert.ok(p.commits <= p.totalCommits, `${slug}: more of my commits than the repo has`);
    assert.ok(p.first <= p.last, `${slug}: first commit is after the last one`);
    assert.ok(p.last <= activity.syncedAt, `${slug}: a commit after the snapshot date`);
  }
});

test("the streak and the busiest day fit inside the year", () => {
  assert.ok(year.longestStreak <= year.activeDays);
  assert.ok(year.busiestDay.date.startsWith(String(year.year)));
  assert.ok(year.busiestDay.date <= activity.syncedAt);
  const month = year.months.find((m) => year.busiestDay.date.startsWith(m.month));
  assert.ok(month, "the busiest day's month is missing");
  assert.ok(year.busiestDay.commits <= month.commits);
});
