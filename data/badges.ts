import activity from "@/data/activity.json";

/**
 * Badges are things that actually happened, with the month they happened in.
 *
 * XP follows Steam's own rules: a badge level is worth 100 XP, and Years of
 * Service is worth 50 XP a year. What sets a badge's level here is how much
 * it took: a certificate is level 1, a hackathon level 2, a launch level 3, a
 * diploma or a security find level 4, first place or production level 5.
 * lib/level.ts turns the total into a profile level with Steam's XP curve.
 */

export type BadgeShape = "circle" | "hex" | "shield" | "square" | "diamond";

export type Badge = {
  id: string;
  name: string;
  /** One sentence: what happened. */
  description: string;
  /** Month earned, YYYY-MM. */
  earned: string;
  level: number;
  xp: number;
  /** Short mark drawn inside the emblem. */
  mark: string;
  shape: BadgeShape;
  /** Emblem colour. */
  tone: "gold" | "green" | "blue" | "red" | "purple" | "silver";
  href?: string;
};

const CODING_SINCE = "2023-01"; // first graded term at Sheridan

// Counted against the snapshot date, not the clock, so the server render and
// the browser always agree.
function yearsSince(month: string, now = new Date(`${activity.syncedAt}T12:00:00Z`)) {
  const [y, m] = month.split("-").map(Number);
  let years = now.getFullYear() - y;
  if (now.getMonth() + 1 < m) years -= 1;
  return Math.max(0, years);
}

const years = yearsSince(CODING_SINCE);

export const badges: Badge[] = [
  {
    id: "capstone",
    name: "Capstone Champion",
    description: "Feather ranked first of more than fifty projects at Sheridan's 2026 capstone showcase, graded 97/100.",
    earned: "2026-08",
    level: 5,
    xp: 500,
    mark: "#1",
    shape: "hex",
    tone: "gold",
    href: "/projects/capstone-ai-finance",
  },
  {
    id: "production",
    name: "On Call",
    description: "Sole developer of TheTripMan's booking platform since August 2025: real customers, real payments, and the fixes that come after.",
    earned: "2025-08",
    level: 5,
    xp: 500,
    mark: "LIVE",
    shape: "square",
    tone: "green",
    href: "/projects/thetripman",
  },
  {
    id: "found-the-hole",
    name: "Found the Hole",
    description: "Proved Feather's live API trusted a client header as identity, then built the gateway that fixes it.",
    earned: "2026-07",
    level: 4,
    xp: 400,
    mark: "401",
    shape: "shield",
    tone: "red",
    href: "/projects/capstone-ai-finance",
  },
  {
    id: "graduate",
    name: "Graduate",
    description: "Advanced Diploma, Software Development and Network Engineering, Sheridan College.",
    earned: "2026-08",
    level: 4,
    xp: 400,
    mark: "SDNE",
    shape: "shield",
    tone: "blue",
    href: "/about",
  },
  {
    id: "launch",
    name: "Launch Day",
    description: "Bloom 1.0 went live: seven modules, cloud sync, installable on a phone.",
    earned: "2026-04",
    level: 3,
    xp: 300,
    mark: "1.0",
    shape: "circle",
    tone: "purple",
    href: "/projects/bloom",
  },
  {
    id: "storefront",
    name: "Opening Day",
    description: "Puuffy's website was up before the shop opened its doors, and it is still maintained.",
    earned: "2026-05",
    level: 3,
    xp: 300,
    mark: "OPEN",
    shape: "square",
    tone: "gold",
    href: "/projects/puffy",
  },
  {
    id: "hackathon",
    name: "BearHacks 2026",
    description: "Built Le Pathétique alone in one weekend, theme: Break the Norm.",
    earned: "2026-04",
    level: 2,
    xp: 200,
    mark: "BH",
    shape: "diamond",
    tone: "red",
    href: "/projects/le-pathetique",
  },
  {
    id: "green-ci",
    name: "Green Build",
    description: "Two public repos where CI gates every push: Cited grades its own search, LANdlord rolls out on Kubernetes.",
    earned: "2026-12",
    level: 2,
    xp: 200,
    mark: "CI",
    shape: "circle",
    tone: "green",
    href: "/projects/landlord",
  },
  {
    id: "years",
    name: "Years of Service",
    description: `Counted from my first term at Sheridan, January 2023. ${years} years so far.`,
    earned: CODING_SINCE,
    level: years,
    xp: years * 50,
    mark: String(years),
    shape: "circle",
    tone: "silver",
  },
  {
    id: "aws",
    name: "AWS Academy Graduate",
    description: "AWS Academy Cloud Developing.",
    earned: "2025-04",
    level: 1,
    xp: 100,
    mark: "AWS",
    shape: "diamond",
    tone: "gold",
    href: "/about#certificates",
  },
  {
    id: "subnetting",
    name: "Subnetting",
    description: "CCNA IP Addressing and Subnetting.",
    earned: "2023-08",
    level: 1,
    xp: 100,
    mark: "/24",
    shape: "diamond",
    tone: "blue",
    href: "/about#certificates",
  },
  {
    id: "ipv6",
    name: "IPv6 Fundamentals",
    description: "APNIC's IPv6 Fundamentals course.",
    earned: "2023-08",
    level: 1,
    xp: 100,
    mark: "v6",
    shape: "diamond",
    tone: "blue",
    href: "/about#certificates",
  },
  {
    id: "cyber",
    name: "Cybersecurity Intro",
    description: "Cisco Introduction to Cybersecurity.",
    earned: "2023-06",
    level: 1,
    xp: 100,
    mark: "SEC",
    shape: "diamond",
    tone: "red",
    href: "/about#certificates",
  },
];

export const featuredBadgeId = "capstone";

export const totalXp = badges.reduce((sum, b) => sum + b.xp, 0);
