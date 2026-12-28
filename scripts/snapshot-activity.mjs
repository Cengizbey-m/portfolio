// Reads the git history of the project repos that sit next to this one and
// writes data/activity.json: how many commits are mine, the first and last
// commit dates, and commits per month. The site never talks to git at build
// time (Vercel only has this repo), so the numbers are a dated snapshot.
//
//   npm run snapshot
//
// Only counts and dates leave this script. No commit messages, no emails.

import { execFileSync } from "node:child_process";
import { existsSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "..");
const projectsDir = resolve(root, "..");

// Every name I have committed under. Team repos also hold other people's
// commits, which is why this filter exists at all.
const MINE = /cengiz|thetripman01/i;

/** slug on the site -> repo folders (relative to the parent of this repo) */
const REPOS = {
  thetripman: ["TheTripman"],
  "capstone-ai-finance": ["Capstone/Feather-Capstone"],
  cited: ["Cited"],
  landlord: ["LANdlord"],
  "clear-to-act": ["clear-to-act"],
  bloom: ["Bloom"],
  puffy: ["Puffy"],
  "le-pathetique": ["BearHacks"],
  "formally-prototype": ["Formally-old", "Formally"],
  "this-site": ["."],
};

function log(repoPath) {
  const out = execFileSync("git", ["-C", repoPath, "log", "--format=%ad|%an", "--date=short"], {
    encoding: "utf8",
  });
  return out
    .split("\n")
    .filter(Boolean)
    .map((line) => {
      const [date, author] = line.split("|");
      return { date, mine: MINE.test(author) };
    });
}

const projects = {};
const myDates = [];

for (const [slug, folders] of Object.entries(REPOS)) {
  const commits = [];
  for (const folder of folders) {
    const repoPath = folder === "." ? root : join(projectsDir, folder);
    if (!existsSync(join(repoPath, ".git"))) {
      console.warn(`skip ${slug}: no repo at ${repoPath}`);
      continue;
    }
    commits.push(...log(repoPath));
  }
  if (commits.length === 0) continue;

  const mine = commits.filter((c) => c.mine);
  const dates = mine.map((c) => c.date).sort();
  const byMonth = {};
  for (const d of dates) byMonth[d.slice(0, 7)] = (byMonth[d.slice(0, 7)] ?? 0) + 1;
  myDates.push(...dates.map((date) => ({ date, slug })));

  projects[slug] = {
    commits: mine.length,
    totalCommits: commits.length,
    first: dates[0],
    last: dates[dates.length - 1],
    byMonth,
  };
}

// Year in Code: my commits in the current year, across every repo above.
const today = new Date();
const year = String(today.getFullYear());
const thisYear = myDates.filter((d) => d.date.startsWith(year));
const perDay = new Map();
for (const { date } of thisYear) perDay.set(date, (perDay.get(date) ?? 0) + 1);

const days = [...perDay.keys()].sort();
let longest = 0;
let run = 0;
let prev = null;
for (const d of days) {
  const t = Date.parse(`${d}T00:00:00Z`);
  run = prev !== null && t - prev === 86_400_000 ? run + 1 : 1;
  longest = Math.max(longest, run);
  prev = t;
}

const months = Array.from({ length: 12 }, (_, i) => {
  const key = `${year}-${String(i + 1).padStart(2, "0")}`;
  return { month: key, commits: thisYear.filter((d) => d.date.startsWith(key)).length };
});

const busiestDay = [...perDay.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))[0] ?? null;
const perProject = {};
for (const { slug } of thisYear) perProject[slug] = (perProject[slug] ?? 0) + 1;

const snapshot = {
  // Local date (the repos live in Toronto), not UTC, so a late-evening run
  // does not stamp tomorrow.
  syncedAt: today.toLocaleDateString("en-CA"),
  projects,
  year: {
    year: Number(year),
    commits: thisYear.length,
    activeDays: perDay.size,
    longestStreak: longest,
    busiestDay: busiestDay ? { date: busiestDay[0], commits: busiestDay[1] } : null,
    months,
    perProject,
  },
};

writeFileSync(join(root, "data", "activity.json"), JSON.stringify(snapshot, null, 2) + "\n");
console.log(`data/activity.json: ${Object.keys(projects).length} projects, ${thisYear.length} commits in ${year}`);
