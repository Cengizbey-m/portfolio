/**
 * The one-page resume. /resume shows it, and `npm run resume` prints it to public/resume.pdf.
 *
 * Written for a person who gives it ten seconds and for the program that reads it before them:
 *  - one column, plain headings, and the names of tools the way postings spell them;
 *  - a bullet is one ordinary sentence, three to five of them for each entry, and no number appears twice;
 *  - everything on it can be shown in a repository, on a live site or on the transcript.
 */

/** Change it whenever something below changes. */
export const updated = "December 2026";

export const contact = {
  place: "Toronto, ON",
  phone: "+1 437-260-2183",
};

export type Entry = {
  title: string;
  where: string;
  when: string;
  /** Tools, or a place. */
  line: string;
  links: { label: string; href: string }[];
  bullets: string[];
};

export const role = "Full-Stack Developer";

export const summary =
  "Full-stack developer who has run a live booking and payments platform alone for over a year, from the database to the support messages. Works in TypeScript, React and PostgreSQL, builds AI agents in Python that have to prove their answers, and writes web APIs in C#. Recent projects are live and covered by tests.";

export const skills: [group: string, tools: string][] = [
  ["Languages", "TypeScript, JavaScript, Python, SQL, C#, Java, Swift, HTML, CSS"],
  ["Frontend", "React, Next.js, Angular, Tailwind CSS, Vite, Zustand, Zod, PWA, WCAG accessibility"],
  ["Backend", "Node.js, Express, Fastify, FastAPI, ASP.NET Core, REST APIs, WebSocket, LangGraph, MCP"],
  ["Data", "PostgreSQL, SQL Server, MongoDB, Supabase, Prisma, Entity Framework Core"],
  ["Delivery", "Docker, Kubernetes, GitHub Actions, AWS, Google Cloud Run, Vercel, Playwright, Jest, pytest, Jira, Scrum"],
];

export const experience: Entry[] = [
  {
    title: "Full-Stack Developer",
    where: "TheTripMan",
    when: "Aug 2025 - Present",
    line: "Remote, Ontario",
    links: [{ label: "thetripman.com", href: "https://www.thetripman.com" }],
    bullets: [
      "As the only developer, built the booking and payments platform of a travel brand with 1.7M followers, replacing bookings by phone and direct message (Next.js, React, TypeScript, PostgreSQL).",
      "Prevented double bookings with a PostgreSQL lock on every booking write and a refund for payments that come late.",
      "Made confirmation survive a missed Stripe webhook, so a booking is confirmed once and its email goes out once.",
      "Built the admin dashboard together with the owner, who now handles every booking without calling a developer.",
      "Wrote 361 automated tests for payments, booking conflicts and orders, which run on every push with GitHub Actions.",
    ],
  },
  {
    title: "Web Developer",
    where: "Puuffy Bakery & Ice Cream",
    when: "2026 - Present",
    line: "Toronto, ON",
    links: [{ label: "puuffy.ca", href: "https://www.puuffy.ca" }],
    bullets: [
      "Launched the bakery's mobile-first site in Next.js, with an open or closed sign that follows Toronto time.",
      "Got the site back into Google Search and Maps after finding robots.txt and noindex hiding it.",
      "Found that the newsletter form was losing every sign-up without showing an error, and retired it.",
    ],
  },
];

export const projects: Entry[] = [
  {
    title: "Cited, AI agent for Canadian compliance law",
    where: "Open source",
    when: "Dec 2026",
    line: "Python, LangGraph, FastAPI, MCP, Docker",
    links: [
      { label: "askcited.vercel.app", href: "https://askcited.vercel.app" },
      { label: "Code", href: "https://github.com/Cengizbey-m/Cited" },
    ],
    bullets: [
      "Wrote an agent that answers compliance questions from 1,042 sections of Canadian privacy and money laundering law.",
      "Check every citation, quote and number in code. A draft that fails twice goes to a person instead of the user.",
      "Compared three search methods on 56 labelled questions (84% right with embeddings, 52% with keyword search).",
    ],
  },
  {
    title: "LANdlord, front desk of a gaming cafe",
    where: "Open source",
    when: "Dec 2026",
    line: "TypeScript, React, Fastify, PostgreSQL, WebSocket, Kubernetes",
    links: [
      { label: "lan-lord.vercel.app", href: "https://lan-lord.vercel.app" },
      { label: "Code", href: "https://github.com/Cengizbey-m/LANdlord" },
    ],
    bullets: [
      "Built the software a gaming cafe would run on, with a live floor view, timed sessions, HST billing and a kiosk screen.",
      "Let a partial unique index settle races, so when two counters start the same PC at once only one of them wins.",
      "Deploy it to Kubernetes in CI, where an update, a broken release and a rollback run under load without a failed request.",
    ],
  },
  {
    title: "Feather, AI market insights platform",
    where: "Capstone, team of four",
    when: "2025 - Present",
    line: "TypeScript, React, FastAPI, Firebase Auth, PostgreSQL, Google Cloud Run",
    links: [{ label: "feathertrade.org", href: "https://www.feathertrade.org/" }],
    bullets: [
      "Found that the API trusted a user ID sent by the browser, proved it with curl and wrote the gateway that fixes it.",
      "Repaired a CI pipeline that had failed for months, then cleared 129 lint errors and 5 failing tests.",
      "Worked in Scrum sprints with Jira on a team that placed first among 50+ capstone projects.",
    ],
  },
];

export const education = {
  school: "Sheridan College",
  place: "Oakville, ON",
  when: "Aug 2026",
  what: "Advanced Diploma, Software Development and Network Engineering",
  more: [
    ["Coursework", "AI and Machine Learning, Cloud Systems, Database Design, .NET, Enterprise Java, Network Security, Linux"],
    ["Certificates", "AWS Academy Cloud Developing, CCNA IP Addressing and Subnetting, IPv6 (APNIC), Cybersecurity (Cisco)"],
  ],
};
