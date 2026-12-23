/**
 * The site's own history, newest first, written from its git log. Version
 * names appear only where the history used one (the "v2.0" commit and the
 * redesign-v3 branch); everything else is a date and what changed.
 */

export type SiteUpdate = {
  date: string; // YYYY-MM-DD
  kind: "Major update" | "Small update" | "Patch";
  title: string;
  version?: string;
  notes: string[];
  /** Short commit hashes the entry was written from. */
  commits: string[];
};

export const siteUpdates: SiteUpdate[] = [
  {
    date: "2026-12-22",
    kind: "Major update",
    version: "v4",
    title: "An account with a history",
    notes: [
      "Cited and LANdlord are in the library: the two public repos where you can read every line and every test.",
      "Recent Activity, the badges and Year in Code now read from a snapshot of my git history instead of numbers typed by hand.",
      "The level is computed from the badges with Steam's own XP curve. It went from 23 to 21, because 23 was made up.",
      "Every project page has patch notes, system requirements and a phone check that says what was actually tested.",
      "Sound effects are off until you turn them on, and the background video waits until the page has loaded.",
      "Fewer icons, fewer boxes, bigger text. The resume is updated for December 2026.",
      "Badges are drawn as medals now, with emblems from game-icons.net (CC BY 3.0). Text is set in Albert Sans, an open font, instead of falling back to Arial.",
      "The home background is Toronto's skyline, a Mixkit clip under its free license. The old clip had no source on record.",
      "Trading cards are gone. They popped up every 90 seconds, which is an interruption, not a feature.",
    ],
    commits: [],
  },
  {
    date: "2026-12-22",
    kind: "Patch",
    title: "Security fixes and a friendlier README",
    notes: ["Dependency advisories fixed with npm audit (DOMPurify, es-toolkit, cross-spawn).", "README rewritten so it reads like a person wrote it."],
    commits: ["bb7f596", "64b05c4"],
  },
  {
    date: "2026-12-11",
    kind: "Patch",
    title: "Hooks lint fixes",
    notes: [
      "Fixed every React hooks lint error without changing what you see.",
      "Whack-a-Bug used to give double points in development because a state updater ran twice. It no longer does.",
    ],
    commits: ["20b36e8"],
  },
  {
    date: "2026-12-01",
    kind: "Small update",
    title: "Case studies rewritten from the code",
    notes: [
      "All six case studies rewritten against the repositories and their git history, so no two tell the same story.",
      "Skill ratings out of five are gone. Each skill links to the project where I used it.",
    ],
    commits: ["9975014"],
  },
  {
    date: "2026-11-29",
    kind: "Patch",
    title: "Fewer labels, one less number",
    notes: [
      "TheTripMan and Puuffy described by the work, without client or freelance labels.",
      "Dropped a Puuffy test count from the resume that I could not back up.",
    ],
    commits: ["d0b0bf8", "3c4c0d9"],
  },
  {
    date: "2026-11-03",
    kind: "Patch",
    title: "Security patches",
    notes: ["Next.js, React and DOMPurify updated for published advisories."],
    commits: ["c34953b"],
  },
  {
    date: "2026-10-21",
    kind: "Small update",
    title: "Resume tune-up",
    notes: [
      "Bullets rewritten as situation, action and result.",
      "Location set to Toronto, and the work-authorization line moved off the sheet after feedback.",
    ],
    commits: ["c97ed5d"],
  },
  {
    date: "2026-10-06",
    kind: "Patch",
    title: "Jira and Scrum on the resume",
    notes: ["Jira and Agile (Scrum) added to all three resume variants, since the capstone ran on both."],
    commits: ["f985752"],
  },
  {
    date: "2026-10-04",
    kind: "Major update",
    title: "It finally feels like Steam",
    notes: [
      "Real Steam colours, the store's blue navigation bar with search, and game-page layouts for every project.",
      "New screenshots taken from the live sites.",
    ],
    commits: ["afcd069"],
  },
  {
    date: "2026-09-20",
    kind: "Small update",
    title: "Resume variants",
    notes: [
      "Three resume variants from one data file: full-stack, QA automation and solutions engineering.",
      "Puuffy opened, so its page now links to puuffy.ca. Home added to the navigation.",
      "The one-page height budget for the resume is written down in the code.",
    ],
    commits: ["72db283", "deddc16", "01299f5"],
  },
  {
    date: "2026-08-16",
    kind: "Small update",
    title: "A resume machines can read",
    notes: ["The resume rebuilt as a black-and-white A4 page that applicant tracking systems can parse."],
    commits: ["e2b2a31"],
  },
  {
    date: "2026-08-15",
    kind: "Major update",
    title: "Rewritten for full-time roles",
    notes: [
      "Repositioned for full-time roles: the #1 capstone and Canadian PR up front.",
      "Feather's page rewritten around the security and gateway work.",
      "A slide puzzle joined the arcade.",
    ],
    commits: ["e37135c", "46a5354", "ab2c520"],
  },
  {
    date: "2026-07-14",
    kind: "Small update",
    title: "Bloom joins the library",
    notes: ["Added Bloom, the cloud-synced planner, with screenshots from the live app."],
    commits: ["6e278b6"],
  },
  {
    date: "2026-06-26",
    kind: "Small update",
    title: "Real screenshots, honest stats",
    notes: ["Replaced placeholder images with real ones, removed numbers I could not source, and polished light mode."],
    commits: ["e51b6e0"],
  },
  {
    date: "2026-06-17",
    kind: "Major update",
    version: "v3",
    title: "Recruiter first",
    notes: ["Rebuilt so the resume, contact links and work status are on the first screen of every page."],
    commits: ["892344f"],
  },
  {
    date: "2026-05-04",
    kind: "Major update",
    version: "v2.0",
    title: "Steam overhaul",
    notes: ["The whole site redone in the Steam style, with Le Pathétique as the newest game in the library.", "next-mdx-remote upgraded to v6 for a security fix."],
    commits: ["016874f", "8c48316"],
  },
  {
    date: "2026-01-10",
    kind: "Small update",
    title: "Project pages and a resume PDF",
    notes: ["Project pages with media galleries, an animated profile background, a hardened contact form, and the first resume PDF."],
    commits: ["c637b68", "2cb7068"],
  },
  {
    date: "2026-01-06",
    kind: "Small update",
    title: "First Steam colours",
    notes: ["A Steam-inspired theme, dark by default."],
    commits: ["f579ab0"],
  },
  {
    date: "2025-12-30",
    kind: "Major update",
    title: "Hello, world",
    notes: ["First commit of the portfolio."],
    commits: ["c10e9e9"],
  },
];
