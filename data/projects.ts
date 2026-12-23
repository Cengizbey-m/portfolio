export type ProjectTag = "Web" | "AI/ML" | "Networking" | "Hackathon" | "DevOps";

export type ProjectLinks = {
  caseStudy: string;
  liveDemo?: string;
  github?: string;
  /** A second public repo worth reading, such as an early version. */
  extraRepo?: { label: string; href: string; note: string };
};

/** The store-page sidebar facts. Real metadata only. */
export type ProjectFacts = {
  role: string;
  type: string;
  status: string;
  year: string;
};

/**
 * Steam lists minimum and recommended specs. Here the two columns are what a
 * visitor needs to use the thing, and what a developer needs to run it.
 */
export type Requirements = {
  use: [label: string, value: string][];
  run: [label: string, value: string][];
};

/**
 * Steam Deck compatibility, translated: did someone actually open it on a
 * phone? "Unknown" is a real Steam rating and the honest answer when nobody
 * has checked.
 */
export type PhoneCheck = {
  verdict: "Verified" | "Playable" | "Unsupported" | "Unknown";
  note: string;
};

/** One dated entry in a project's history, taken from its git log. */
export type PatchNote = {
  /** YYYY-MM-DD, or YYYY-MM when only the month is known. */
  date: string;
  /** Display label when the exact day is not known, e.g. "Summer 2026". */
  when?: string;
  title: string;
  kind?: "major" | "minor" | "event";
};

export type Project = {
  /** Store title, the way Steam shows a game name: no brackets. */
  name: string;
  /** What it is, in a few words. Shown under the name. */
  subtitle: string;
  slug: string;
  tags: ProjectTag[];
  /** One-line headline fact. Shown on the capsule. */
  highlight?: string;
  short: string;
  problem: string;
  role: string;
  stack: string[];
  impact: string[];
  facts: ProjectFacts;
  requirements: Requirements;
  phone: PhoneCheck;
  patchNotes: PatchNote[];
  /** Slugs for "More like this". */
  related: string[];
  /** Said plainly wherever an AI coding assistant did a large share of the typing. */
  aiNote?: string;
  coverImage?: string;
  gallery?: string[];
  demoVideo?: string;
  links: ProjectLinks;
  confidentialityNote?: string;
};

/*
 * Evidence rule, same as the resume: every number and claim below is backed
 * by the repository, the live site, or the transcript. TheTripMan's numbers
 * were measured from a clean checkout on 20 Dec 2026 (361 tests in 32 files,
 * 40 API routes, 13 Prisma models, about 28,700 lines of TypeScript). If the
 * code changes, measure again before changing a number here.
 *
 * Feather: no machine-learning claims. The forecasting services are not in a
 * repository I can show, so only the gateway, security and CI work is
 * described as mine.
 *
 * Cited and LANdlord: built with Claude Code as a coding assistant, and the
 * pages say so, the same way the READMEs do. No accuracy figure for Cited's
 * answers (never measured with a real model), and no claim that a real venue
 * runs LANdlord.
 *
 * Patch notes come from each repo's git log. The phone checks were done at
 * 375 px on 22 Dec 2026.
 */
export const projects: Project[] = [
  {
    name: "TheTripMan",
    subtitle: "Booking and payments platform",
    slug: "thetripman",
    tags: ["Web"],
    highlight: "Live · taking real payments",
    short:
      "The booking and payments platform behind thetripman.com, for a transportation brand with a 1.7M-follower audience. Customers book and pay through Stripe, and the owner runs every reservation from an admin dashboard instead of a phone. I built it alone and still run it.",
    problem:
      "The business had reach but no way to turn it into bookings. Requests arrived as Instagram DMs and phone calls, payment happened in person or not at all, and nothing was recorded anywhere searchable. Every reservation cost the owner a conversation, and a no-show cost real money because nothing was collected up front.",
    role:
      "Sole developer since August 2025. Design, frontend, API, database schema, Stripe, deployment, and the production support that comes after. I still ship changes against live traffic.",
    stack: [
      "Next.js 16 (App Router), React 19",
      "TypeScript",
      "Tailwind + shadcn/ui",
      "Stripe (Checkout, PaymentIntents, signed webhooks)",
      "PostgreSQL (Neon) + Prisma",
      "Cal.com / FullCalendar / Google Calendar sync",
      "Resend (transactional email)",
      "Jest, React Testing Library, jest-axe",
      "GitHub Actions (CI)",
      "Zod, bcrypt",
      "Vercel, GA4",
    ],
    impact: [
      "Replaced DM-and-phone bookings with a self-serve flow that takes payment up front, so a no-show no longer costs the business money.",
      "Wrote 361 automated tests across 32 files, including jest-axe accessibility checks, and set up CI so type checks, lint and every test run on each push.",
      "A booking confirms only when Stripe itself says the payment succeeded. The signed webhook, a server-side check when the customer returns from checkout, and an admin sync button share one atomic claim, so a missed webhook cannot leave a paid customer on pending and only one path sends the emails.",
      "Payments that cannot be applied, such as a second booking for a slot that is already taken, are refunded automatically under an idempotency key, so the business never keeps money for a ride it did not confirm.",
      "Built the authenticated admin dashboard (bcrypt-hashed login, Zod-validated input) the owner uses to run every reservation without calling me.",
      "Paid bookings send a Resend confirmation and create Google Calendar events, with no manual follow-up.",
      "Redesigned and relaunched the site in fall 2026, added a merch store on Stripe Checkout, and moved it onto thetripman.com.",
    ],
    facts: { role: "Solo", type: "Commercial", status: "Live in production", year: "Since Aug 2025" },
    requirements: {
      use: [
        ["Device", "Any phone or desktop browser"],
        ["Account", "None. Stripe handles the card"],
        ["Network", "Yes. It books real rides"],
      ],
      run: [
        ["Runtime", "Node.js 20.9 or newer"],
        ["Database", "PostgreSQL (Neon in production)"],
        ["Keys", "Stripe, Resend, Google Calendar"],
        ["Size", "About 28,700 lines of TypeScript"],
        ["Access", "Private repository"],
      ],
    },
    phone: {
      verdict: "Verified",
      note: "Most customers arrive from Instagram on a phone. The home page, booking and the shop were checked at 375 px with no sideways scrolling.",
    },
    patchNotes: [
      { date: "2025-10-24", title: "First commit: the booking flow on Next.js, Prisma and PostgreSQL", kind: "major" },
      { date: "2025-11-09", title: "Admin dashboard behind its own sign-in, ready for launch" },
      { date: "2026-01-19", title: "Patched the React Server Components advisories the week they came out" },
      { date: "2026-02-02", title: "Availability rules, a booking calendar and editable admin blocks" },
      { date: "2026-02-07", title: "Stripe pricing, and no booking confirms until it is paid", kind: "major" },
      { date: "2026-06-04", title: "HST on every price, 30-minute slots, rate limiting" },
      { date: "2026-06-26", title: "Every booking shown in its own timezone, for the Europe tour" },
      { date: "2026-07-06", title: "Admin calendar in true timezones, with Google Calendar quick-add" },
      { date: "2026-09-29", title: "Relaunched thetripman.com: brand site, merch store, a full security pass", kind: "major" },
      { date: "2026-10-19", title: "Same-day bookings, and paid bookings no longer depend on the webhook alone" },
      { date: "2026-11-03", title: "Next.js and React security patches" },
      { date: "2026-12-22", title: "CI on every push: type checks, lint and all 361 tests" },
    ],
    related: ["puffy", "bloom", "capstone-ai-finance"],
    coverImage: "/images/tripman/tm-1.webp",
    gallery: [
      "/images/tripman/tm-1.webp",
      "/images/tripman/tm-2.webp",
      "/images/tripman/tm-3.webp",
      "/images/tripman/tm-4.webp",
      "/images/tripman/tm-5.webp",
      "/images/tripman/tm-6.webp",
    ],
    links: {
      caseStudy: "/projects/thetripman",
      // The booking platform I built. trvoo.com is the same company's rider-app
      // marketing site and is linked from the case study instead, so the card
      // keeps one unambiguous "this is the thing I made" link.
      liveDemo: "https://www.thetripman.com",
    },
    confidentialityNote:
      "The production repository is private for business reasons. Screenshots avoid customer and booking data.",
  },
  {
    name: "Feather",
    subtitle: "AI market insights platform, capstone",
    slug: "capstone-ai-finance",
    tags: ["Web", "AI/ML"],
    highlight: "Ranked #1 of 50+",
    short:
      "A market insights platform my team of four built over a full academic year: market and sector views, what-if portfolios, SEC risk extraction and news sentiment. Judged first of more than fifty projects at Sheridan's 2026 showcase and graded 97/100. I own the API gateway and the security work behind it.",
    problem:
      "Partway through the year I tested the running service instead of reading its code, and found that the API trusted whatever identity the caller put in a header. Anyone could read or write any account. Fixing it properly meant putting a gateway in front of the backend, and that became the work I owned for the rest of the project.",
    role:
      "Team of four, two terms, and still going after graduation. I own the API gateway that fronts the backend, the authentication and rate limiting inside it, and the security review of the whole system. I also co-built the worker that feeds the app market data, and owned the API contract between the Python service and the React client.",
    stack: [
      "Vercel edge functions (API gateway)",
      "TypeScript",
      "Firebase Auth (Google sign-in, JWKS token verification)",
      "Supabase / Neon PostgreSQL with Row Level Security",
      "Google Cloud Run (three services)",
      "FastAPI (Python) reference service",
      "React 18 + TypeScript (Vite), TanStack Query, Zustand",
      "Alpha Vantage market data",
      "Docker, GitHub Actions, Vitest, pytest",
    ],
    impact: [
      "Judged #1 out of 50+ capstone projects at the 2026 showcase, graded 97/100 in the final term, up from 94/100 at the prototype stage.",
      "Found an authentication hole in the running service and built the fix: the API trusted a client-supplied header as proof of identity, so any caller could read or write any account. I proved it against production with curl before writing a line of the fix.",
      "Built the API gateway that now sits in front of the backend. It verifies Firebase ID tokens against Google's published signing keys, discards client-supplied identity, and rewrites user fields inside request bodies so a spoofed body cannot get past a verified header.",
      "Made the gateway an allowlist rather than a proxy: an unrecognised path returns 404 and never reaches the upstream, because a proxy that forwards anything is an open proxy wearing your domain and your TLS certificate.",
      "Implemented dual-window rate limiting, a short burst budget plus a longer sustained one, with counters in Postgres so every edge instance shares a single number instead of each keeping its own.",
      "Audited the database and found 12 tables with Row Level Security switched off, including user profiles holding emails and display names. Wrote the migration that turns it on, keeps public reads on market data, and limits the user tables to the service role.",
      "Co-built the Cloud Run worker that feeds the app market data. My part: pulling from Alpha Vantage, writing to Neon PostgreSQL, scheduling, and caching.",
      "Repaired a CI pipeline that had been failing on every run for months, caused by an unresolvable ESLint config path and a missing test dependency, then cleared the 129 lint errors and 5 test failures hiding behind it.",
      "Wrote the security plan the team works from, with a reproduction command for every finding so nothing rests on my word alone.",
    ],
    facts: {
      role: "Gateway and security owner, team of 4",
      type: "Capstone (full year)",
      status: "#1 of 50+, graded 97/100",
      year: "Since Nov 2025",
    },
    requirements: {
      use: [
        ["Device", "Any desktop or phone browser"],
        ["Account", "Guest mode opens the Market page; the rest needs a sign-in"],
      ],
      run: [
        ["Services", "Three Cloud Run services, Firebase Auth, PostgreSQL"],
        ["Data", "An Alpha Vantage key"],
        ["Access", "Private team repository"],
      ],
    },
    phone: {
      verdict: "Playable",
      note: "The landing page was checked at 375 px with no sideways scrolling. The signed-in app has not been checked on a phone, so it gets Playable, not Verified.",
    },
    patchNotes: [
      { date: "2025-11-13", title: "First commit of the team repository: the starting code, pushed for all four of us", kind: "major" },
      { date: "2026-05-22", title: "Register, email verification and password reset flows; account page" },
      { date: "2026-06-29", title: "Google and guest sign-in; the prediction-based portfolio basket" },
      { date: "2026-07-10", title: "Rate limiting, and the first draft of the security plan" },
      { date: "2026-07-29", title: "Repaired the lint pipeline, fixed two auth flaws, put the gateway in front", kind: "major" },
      { date: "2026-07-30", title: "Row Level Security migration for the 12 open tables; public landing page" },
      { date: "2026-08", when: "Summer 2026", title: "Ranked #1 of 50+ at the capstone showcase, graded 97/100", kind: "event" },
    ],
    related: ["cited", "landlord", "thetripman"],
    coverImage: "/images/feather/ft-1.webp",
    gallery: [
      "/images/feather/ft-1.webp",
      "/images/feather/ft-2.webp",
      "/images/feather/ft-3.webp",
      "/images/feather/ft-4.webp",
      "/images/feather/ft-5.webp",
      "/images/feather/ft-6.webp",
    ],
    links: {
      caseStudy: "/projects/capstone-ai-finance",
      liveDemo: "https://www.feathertrade.org/",
      extraRepo: {
        label: "Feather-early",
        href: "https://github.com/Cengizbey-m/Feather-early",
        note: "Where it started in fall 2025, before the team moved to a shared private repo",
      },
    },
    confidentialityNote:
      "The team repository is private. The early version I started alone is public, linked below.",
  },
  {
    name: "Cited",
    subtitle: "AI agent for Canadian compliance law",
    slug: "cited",
    tags: ["AI/ML"],
    highlight: "68 tests · search measured in CI",
    short:
      "Ask about Canadian privacy law (PIPEDA) or anti-money-laundering law (the PCMLTFA) in plain words, and Cited answers with the exact section it is standing on. Plain code checks every citation, quote and number before you see the answer, and a draft that fails twice waits for a person.",
    problem:
      "Language models sound just as sure when they are right as when they just made up a deadline, and a compliance team cannot work with that. The question was how to build an agent that cannot hand over an answer the law does not support.",
    role:
      "Solo, built in December 2026 with Claude Code as a coding assistant. The README explains each design decision and what it costs.",
    stack: [
      "Python 3.12",
      "LangGraph (state machine with checkpoints)",
      "Embeddings (bge-small, computed locally) and BM25",
      "FastAPI (REST API)",
      "Model Context Protocol (MCP) server",
      "Any OpenAI-compatible model (Ollama by default)",
      "Pytest, mypy, ruff",
      "Docker, GitHub Actions",
    ],
    impact: [
      "Cut 1,042 citable sections out of the acts and regulations, straight from Justice Canada's open XML.",
      "Measured the search instead of guessing: on 56 labelled questions, embeddings put the right section in the top 8 for 84%, rank fusion 73% and keyword search 52%. The fused ranking was supposed to win and did not, so embeddings became the default.",
      "Wrote three checks in plain code, no model involved: every cited section was retrieved, every quote appears word for word, every number appears in the cited text.",
      "A draft that fails gets one retry with a note on what was wrong. A second failure pauses the run until a person approves, corrects or rejects it, and the checkpoint lets the run resume.",
      "68 tests with a scripted model, including models that obey an injected order or invent a quote, a deadline or a section. Each one has to be stopped by the checks.",
      "CI runs ruff, mypy and the tests, grades the search (it fails below 70% in the top 5), then builds the Docker image and runs a real search inside it.",
    ],
    facts: { role: "Solo, with Claude Code", type: "Open source", status: "Public, CI green", year: "Dec 2026" },
    requirements: {
      use: [
        ["Interface", "A terminal, the REST API, or any MCP client"],
        ["Model", "None for search; any OpenAI-compatible model for answers"],
      ],
      run: [
        ["Runtime", "Python 3.12 or newer"],
        ["Default model", "Ollama with qwen3:4b on the same machine"],
        ["Optional", "Docker"],
        ["Install", "pip install -e ."],
      ],
    },
    phone: {
      verdict: "Unsupported",
      note: "It is a command line tool, an API and an MCP server. It runs wherever your terminal or your editor runs.",
    },
    patchNotes: [
      { date: "2026-12-20", title: "First working agent: ingest, search, the three checks, human review", kind: "major" },
      { date: "2026-12-20", title: "Answer budget raised from 900 to 4,000 tokens for models that think first" },
      { date: "2026-12-22", title: "Public on GitHub; CI green on the first push", kind: "major" },
      { date: "2026-12-22", title: "Actions pinned to commit SHAs, Dependabot keeps them current" },
    ],
    related: ["landlord", "capstone-ai-finance", "le-pathetique"],
    aiNote: "Built in December 2026 with Claude Code as a coding assistant. The README says the same.",
    coverImage: "/images/cited/ct-1.webp",
    gallery: ["/images/cited/ct-1.webp", "/images/cited/ct-2.webp", "/images/cited/ct-3.webp"],
    links: {
      caseStudy: "/projects/cited",
      github: "https://github.com/Cengizbey-m/Cited",
    },
  },
  {
    name: "LANdlord",
    subtitle: "Gaming lounge management",
    slug: "landlord",
    tags: ["Web", "DevOps"],
    highlight: "Rollout tested on Kubernetes in CI",
    short:
      "Every gaming cafe counter hears the same three questions all night: who is on PC 7, how long do they have left, and how much do they owe. LANdlord answers all three. Staff see every station live, each machine shows its own countdown, and a small agent locks the PC when time runs out.",
    problem:
      "A counter with two staff and twenty PCs is a race condition waiting to happen: two people press Start on the same machine, a server restarts mid-session, a PC loses the network with twenty minutes paid. The system had to stay correct through all of it, and deploy without anyone noticing.",
    role:
      "Solo, built in December 2026 with Claude Code as a coding assistant. The README gives the reason behind each guarantee and where it lives: the database, the server or the agent.",
    stack: [
      "TypeScript",
      "Node.js (Fastify)",
      "React (counter and kiosk screens)",
      "PostgreSQL (LISTEN/NOTIFY, partial unique index)",
      "WebSocket",
      "Python agent (standard library only)",
      "Docker, Kubernetes (kind)",
      "Prometheus metrics",
      "Vitest, PGlite, GitHub Actions",
    ],
    impact: [
      "Two counters pressing Start together cannot double-book a station: a partial unique index allows one open session per station, and the second request gets a clear refusal.",
      "No state in the server. A station's status is worked out from the database and the clock on every read, so any copy can answer and a restart loses nothing.",
      "Live without polling: each change sends a PostgreSQL NOTIFY inside its transaction, every server copy pushes it to its screens, and a full refresh every five seconds repairs anything missed.",
      "The agent is told the seconds left, not a time of day, because a network-booted PC can have a wrong clock. If the server disappears, the player keeps playing to the last known end, and then the PC locks.",
      "Pressing End twice costs once, prices are whole cents, and a session keeps the hourly rate it started with.",
      "CI deploys two replicas to a fresh kind cluster, ships an update, ships a broken release and rolls it back while a client keeps asking for its remaining time. One failed request fails the build.",
    ],
    facts: { role: "Solo, with Claude Code", type: "Open source", status: "Public, CI green", year: "Dec 2026" },
    requirements: {
      use: [
        ["Counter", "Any browser on the staff screen"],
        ["Stations", "A browser per PC for the countdown; the agent locks it"],
      ],
      run: [
        ["Runtime", "Node.js 24"],
        ["Database", "None for the demo (PostgreSQL in WebAssembly)"],
        ["Production", "PostgreSQL, Docker or Kubernetes"],
        ["Agent", "Python 3, standard library only"],
        ["Try it", "npm run demo"],
      ],
    },
    phone: {
      verdict: "Playable",
      note: "The counter screen works at 375 px, one station per row, but it was made for the monitor behind the counter. The kiosk is a full-screen page meant for each PC.",
    },
    patchNotes: [
      { date: "2026-12-20", title: "First version: counter, kiosk, billing with HST, the station agent", kind: "major" },
      { date: "2026-12-22", title: "Public on GitHub; the Kubernetes rollout test passes in CI", kind: "major" },
      { date: "2026-12-22", title: "Actions pinned to commit SHAs, Dependabot keeps them current" },
    ],
    related: ["cited", "thetripman", "capstone-ai-finance"],
    aiNote: "Built in December 2026 with Claude Code as a coding assistant. The README says the same.",
    coverImage: "/images/landlord/ll-1.webp",
    gallery: [
      "/images/landlord/ll-1.webp",
      "/images/landlord/ll-2.webp",
      "/images/landlord/ll-3.webp",
      "/images/landlord/ll-4.webp",
    ],
    links: {
      caseStudy: "/projects/landlord",
      github: "https://github.com/Cengizbey-m/LANdlord",
    },
  },
  {
    name: "Bloom",
    subtitle: "Cloud-synced life planner",
    slug: "bloom",
    tags: ["Web"],
    highlight: "Live · 7 modules · cloud synced",
    short:
      "A launched planner holding calendar, tasks, habits, notes, journal, goals, and a focus timer in one place. Sign in with Google and your data follows you: start something on your phone, finish it on your laptop, and keep working with no connection at all.",
    problem:
      "Planner apps either sync well and feel like enterprise software, or feel nice and lose your data between devices. I wanted one that does both, and that does not punish you for missing a day.",
    role:
      "Sole developer and designer. Data model, sync engine, authentication, theming, and every screen.",
    stack: [
      "React + TypeScript (Vite)",
      "Tailwind CSS v4",
      "Zustand (local state and persistence)",
      "Supabase (PostgreSQL, Google Auth, Realtime)",
      "PWA with Workbox (offline support)",
      "Row Level Security + DOMPurify",
      "Framer Motion",
      "Vercel",
    ],
    impact: [
      "Seven connected modules, three themes, custom accent colours, achievements, and an installable PWA build, all live.",
      "Built an offline-first sync engine: writes land in local state immediately, then sync to Postgres on a debounce, so the interface never waits on the network.",
      "Wired Realtime subscriptions so a change on one device shows up on every other signed-in device, including theme and settings.",
      "Secured user data with Row Level Security on all 19 Postgres tables, isolating every account at the database level rather than trusting client-side checks.",
      "Rewrote the sync engine after the first version lost data: changes now wait in a queue saved on the device, and a pull from the cloud can no longer overwrite edits that have not been uploaded yet.",
      "Added a 30-day consistency score next to each habit streak, so one missed day costs a few points instead of wiping out months of progress.",
      "Added a global Ctrl/Cmd+K quick-add that creates a task, event, or note from any screen in about two seconds.",
    ],
    facts: { role: "Solo", type: "Product", status: "Live", year: "Since Apr 2026" },
    requirements: {
      use: [
        ["Device", "Any browser; installs as an app"],
        ["Account", "Google sign-in, or try it without one"],
        ["Network", "Optional. It works offline and syncs later"],
      ],
      run: [
        ["Runtime", "Node.js and Vite"],
        ["Backend", "A Supabase project"],
        ["Access", "Private repository"],
      ],
    },
    phone: {
      verdict: "Verified",
      note: "Built to live on a phone: bottom navigation, installable as an app, and checked at 375 px.",
    },
    patchNotes: [
      { date: "2026-04-12", title: "First release: calendar, tasks, notes, cloud sync and Google sign-in", kind: "major" },
      { date: "2026-04-13", title: "Security hardening; habits that forgive a missed day" },
      { date: "2026-04-22", title: "Version 1.0: profiles, a global focus timer, notifications, new phone navigation", kind: "major" },
      { date: "2026-07-07", title: "Version 2.0: rewrote the sync engine after the first one lost data", kind: "major" },
      { date: "2026-07-08", title: "Full audit of all eleven pages, and a build date in Settings" },
      { date: "2026-11-03", title: "DOMPurify, Vite and build tooling security patches" },
      { date: "2026-12-22", title: "Another round of dependency security fixes" },
    ],
    related: ["formally-prototype", "thetripman", "puffy"],
    coverImage: "/images/bloom/bl-1.webp",
    gallery: [
      "/images/bloom/bl-1.webp",
      "/images/bloom/bl-2.webp",
      "/images/bloom/bl-3.webp",
      "/images/bloom/bl-4.webp",
      "/images/bloom/bl-5.webp",
      "/images/bloom/bl-6.webp",
    ],
    links: {
      caseStudy: "/projects/bloom",
      liveDemo: "https://bloom-cal.vercel.app",
    },
    confidentialityNote:
      "The repository is private while Bloom prepares for a public launch on web, iOS, and Android.",
  },
  {
    name: "Puuffy",
    subtitle: "Bakery and ice cream shop website",
    // The shop's registered name is Puuffy Bakery & Ice Cream: the sign, Google
    // Maps, Uber Eats, Instagram, puuffy.ca and the resume all spell it that
    // way. The slug keeps the old "puffy" spelling so existing links still work.
    slug: "puffy",
    tags: ["Web"],
    highlight: "Live at puuffy.ca · still on it",
    short:
      "The website for Puuffy Bakery & Ice Cream on Spadina in Toronto. I built it before the shop opened and still maintain it now that it has. Mobile-first, because nearly everyone finds a dessert shop on a phone.",
    problem:
      "A bakery preparing to open on Spadina, with nothing online at all. Before a shop opens it has no foot traffic to fall back on, so the site had to do the work a storefront window normally does: say what they make, where they will be, and when they open. The shop has since opened, and the site's job changed with it.",
    role:
      "Sole developer. Design, build, deployment, and the ongoing work since launch: content updates, the Google listing, and what comes next.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
    impact: [
      "Took a business from no web presence at all to a site that carried it through opening, first as the only thing a customer could find and now as the place they check before walking in.",
      "Built the layout mobile-first and tuned it for Core Web Vitals, since a dessert shop is found on a phone far more often than on a desktop.",
      "Got the shop onto Google Search and Maps, so it turns up in local search rather than only for people already walking past it.",
      "Relaunched it the week the shop opened: real hours with a live open-or-closed badge computed in Toronto time, one-tap directions, calls and Uber Eats ordering, and LocalBusiness structured data so search shows the same name, address and hours as the Google listing.",
      "Audited the live site during the relaunch and found it was blocked from search engines and its signup form was silently dropping every email. Fixed both, upgraded a framework version with published security advisories, and removed personal contact details that were shipping to every visitor.",
      "Still on it: a QR-code menu for in-store scanning, and menu and content updates as the kitchen's offering settles.",
    ],
    facts: { role: "Solo", type: "Commercial", status: "Live", year: "Since May 2026" },
    requirements: {
      use: [
        ["Device", "A phone, mostly"],
        ["Appetite", "Recommended"],
      ],
      run: [
        ["Runtime", "Node.js, Next.js"],
        ["Hosting", "Vercel, deployed on every push"],
        ["Access", "Private repository"],
      ],
    },
    phone: {
      verdict: "Verified",
      note: "Designed at phone width first. Hours, the open-now badge, directions and ordering were checked at 375 px.",
    },
    patchNotes: [
      { date: "2026-05-01", title: "Pre-launch site, before the shop opened", kind: "major" },
      { date: "2026-05-02", title: "The shop's official brand identity: logos and palette" },
      { date: "2026-10-04", title: "Relaunched for the open shop: hours, open-now badge, ordering", kind: "major" },
      { date: "2026-10-15", title: "Redesigned around the new photo shoot" },
      { date: "2026-11-03", title: "Next.js and React security patches" },
    ],
    related: ["thetripman", "bloom", "this-site"],
    coverImage: "/images/puffy/pf-1.webp",
    gallery: [
      "/images/puffy/pf-1.webp",
      "/images/puffy/pf-2.webp",
      "/images/puffy/pf-3.webp",
      "/images/puffy/pf-4.webp",
      "/images/puffy/pf-5.webp",
    ],
    links: {
      caseStudy: "/projects/puffy",
      liveDemo: "https://www.puuffy.ca",
    },
    confidentialityNote:
      "The repository is private, so the live site is the source of truth.",
  },
  {
    name: "Le Pathétique",
    subtitle: "AI food critic, BearHacks 2026",
    slug: "le-pathetique",
    tags: ["AI/ML", "Web", "Hackathon"],
    highlight: "Built solo in one weekend",
    short:
      "Photograph your questionable cooking and a pretentious French critic reviews it out loud, then hands you three recipes to redeem yourself. A multimodal pipeline wrapped in a brutalist newspaper interface.",
    problem:
      "Hackathon judging happens in a loud room on shared Wi-Fi, and an AI demo is only as reliable as the services behind it. I wanted something fun that I could still demo if those services were out of reach.",
    role:
      "Solo build over one weekend. Persona design, the Vision to Gemini to ElevenLabs pipeline, the interface, and the mock mode.",
    stack: [
      "Next.js 16 (App Router)",
      "React 19",
      "TypeScript",
      "Tailwind v4",
      "Google Cloud Vision (image labeling)",
      "Gemini Flash (critique and recipe generation)",
      "ElevenLabs (speech synthesis)",
      "Web Audio API",
    ],
    impact: [
      "Chained three separate AI services into one pipeline that turns a photo into spoken audio critique and three tiered recipes.",
      "Built a mock mode: started without API keys, the app runs on canned critiques and recipes, so a dead venue connection does not end the demo.",
      "Added a voice fallback: if a critic's ElevenLabs voice is unavailable, speech retries with a backup voice and the interface says so.",
      "Wrote 6 distinct critic personas with 13 hidden easter eggs so repeat use keeps finding new material.",
      "Went from empty repo to working multimodal demo in a single weekend, solo.",
    ],
    facts: { role: "Solo", type: "Hackathon (BearHacks 2026)", status: "Shipped", year: "Apr 2026" },
    requirements: {
      use: [
        ["Device", "A browser and a photo of your dinner"],
        ["Ego", "Optional, and at risk"],
      ],
      run: [
        ["Runtime", "Node.js, npm run dev"],
        ["Keys", "Google Cloud Vision, Gemini, ElevenLabs"],
        ["Without keys", "Mock mode, canned critiques"],
      ],
    },
    phone: {
      verdict: "Unknown",
      note: "There is no live deployment to check. The layout was made responsive on day two of the hackathon, but nobody has tried the camera flow on a phone since.",
    },
    patchNotes: [
      { date: "2026-04-25", title: "Built at BearHacks 2026, theme: Break the Norm", kind: "major" },
      { date: "2026-04-26", title: "Responsive layout and a print layout, before judging" },
      { date: "2026-12-22", title: "Next.js 16.5.3 security update; README links the Devpost entry" },
    ],
    related: ["cited", "bloom", "this-site"],
    coverImage: "/images/le-pathetique/home.jpg",
    gallery: [
      "/images/le-pathetique/home.jpg",
      "/images/le-pathetique/recipes.jpg",
      "/images/le-pathetique/verdict.jpg",
    ],
    links: {
      caseStudy: "/projects/le-pathetique",
      github: "https://github.com/Cengizbey-m/Le-Pathetique",
      liveDemo: "https://devpost.com/software/le-pathetique",
    },
    confidentialityNote:
      "There is no live deployment. The code is public, and the Devpost entry has the write-up and screenshots.",
  },
  {
    name: "Formally",
    subtitle: "Fitness and habit platform, in development",
    slug: "formally-prototype",
    tags: ["Web"],
    highlight: "In development · mobile rebuild",
    short:
      "A fitness and habit platform. The first version was a web prototype with onboarding, programs, progress tracking, real-time chat and an admin panel. It is now being rebuilt from zero as a mobile app with Expo and Supabase.",
    problem:
      "Fitness apps ask for a lot of configuration before they give you anything useful. The prototype tested how much of that setup could be deferred or removed entirely without losing the plan quality.",
    role:
      "Solo build. User flows, the component library, the Express API, and authentication in the prototype; the plan and foundation of the mobile rebuild.",
    stack: [
      "Prototype: React, Node.js / Express, MongoDB",
      "JWT auth + role-based access",
      "Socket.io",
      "Docker Compose, GitHub Actions",
      "Rebuild: Expo (React Native), Supabase",
    ],
    impact: [
      "Built JWT authentication with role-based access for separate admin and member views.",
      "Added real-time messaging and group chats over Socket.io, plus an admin panel in English and Turkish.",
      "Ran the API and MongoDB with Docker Compose, and set up GitHub Actions to run the backend and frontend tests on Node 20 and 22, plus a lint job, on every push and pull request to main and dev.",
      "Built a reusable component library that became the starting point for how I structure interfaces in later projects.",
      "Started the rebuild in July 2026: an Expo app, a Supabase backend, the brand, and a written plan for every phase.",
    ],
    facts: { role: "Solo", type: "Product", status: "In development", year: "Since Aug 2025" },
    requirements: {
      use: [
        ["Device", "A phone, once the rebuild ships"],
        ["Available", "Not yet"],
      ],
      run: [
        ["Prototype", "Node.js, MongoDB, Docker Compose"],
        ["Rebuild", "Expo, a Supabase project"],
        ["Access", "Private repositories"],
      ],
    },
    phone: {
      verdict: "Unknown",
      note: "The prototype was a desktop web app. The rebuild is a phone app, and it is not out yet.",
    },
    patchNotes: [
      { date: "2025-08-04", title: "Prototype: React, Express and MongoDB, with CI on Node 20 and 22", kind: "major" },
      { date: "2026-02-13", title: "Social features, auth and stability work on the prototype" },
      { date: "2026-07-02", title: "Rebuild begins: Expo app, Supabase backend, brand and a full plan", kind: "major" },
      { date: "2026-11-03", title: "Data API access set up for the new tables" },
    ],
    related: ["bloom", "puffy", "thetripman"],
    coverImage: "/images/Formally-Home.png",
    gallery: [
      "/images/Formally-Home.png",
      "/images/Formally-Nutrition.png",
      "/images/Formally-AiProgramBuilder.png",
      "/images/Formally-Workout-Session.png",
      "/images/Formally-Settings.png",
    ],
    links: {
      caseStudy: "/projects/formally-prototype",
    },
    confidentialityNote:
      "Both repositories are private while the rebuild is in progress. The screenshots are from the web prototype.",
  },
  {
    name: "This site",
    subtitle: "A portfolio that keeps a Steam account's history",
    slug: "this-site",
    tags: ["Web"],
    highlight: "You are here",
    short:
      "The page you are reading. A Next.js site dressed as the Steam client, where the badges, the level and the activity feed come from my real work: git history, real dates, real tests. It has been rebuilt four times since December 2025, and the patch notes keep the receipts.",
    problem:
      "A themed portfolio is easy to make and easy to make annoying. The hard part was keeping the theme while a recruiter can still find the resume in one click, nothing plays a sound they did not ask for, and every number on the page has a source.",
    role: "Design, build and content. The resume PDF is printed from the same data the site shows, so the two cannot drift apart.",
    aiNote: "The later redesigns, this one included, were built with Claude Code as a coding assistant.",
    stack: [
      "Next.js 16 (App Router), React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "MDX case studies",
      "Web Audio API (sound effects, off by default)",
      "Headless Edge for the resume PDF",
      "Vercel, GitHub Actions",
    ],
    impact: [
      "Recent Activity, badges and the Year in Code page read from a snapshot of my repos (npm run snapshot), not from numbers typed by hand.",
      "The level is computed from the badges with Steam's own XP curve, and the badges page shows the math.",
      "Achievements and six mini-games live in the browser with no backend and no tracking of who you are.",
      "One data file drives the web resume, the print view and the PDF, so a fact changes in one place.",
      "Four redesigns in a year, each one written up in the patch notes with what changed and why.",
    ],
    facts: { role: "Solo", type: "Portfolio", status: "Live, you are on it", year: "Since Dec 2025" },
    requirements: {
      use: [
        ["Device", "You already meet them"],
        ["Sound", "Off until you turn it on"],
      ],
      run: [
        ["Runtime", "Node.js 20 or newer"],
        ["Start", "npm install, npm run dev"],
        ["Refresh data", "npm run snapshot"],
      ],
    },
    phone: {
      verdict: "Verified",
      note: "Checked at 375 and 320 px. The phone layout drops the sidebar and puts the resume and contact buttons first.",
    },
    patchNotes: [],
    related: ["thetripman", "le-pathetique", "cited"],
    coverImage: "/images/this-site/site-1.webp",
    gallery: ["/images/this-site/site-1.webp", "/images/this-site/site-2.webp", "/images/this-site/site-3.webp"],
    links: {
      caseStudy: "/projects/this-site",
      github: "https://github.com/Cengizbey-m/portfolio",
    },
  },
];

export const projectSlugs = projects.map((p) => p.slug);

/** When the Verified and Playable phone ratings were checked, at 375 px wide. */
export const PHONE_CHECKED_ON = "2026-12-22";

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

/** "TheTripMan, Booking and payments platform" for titles and alt text. */
export function projectTitle(p: Project) {
  return `${p.name}: ${p.subtitle}`;
}
