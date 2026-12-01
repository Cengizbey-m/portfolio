export type ProjectTag = "Web" | "AI/ML" | "Networking" | "Hackathon";

export type ProjectLinks = {
  caseStudy: string;
  liveDemo?: string;
  github?: string;
  app?: string;
};

export type Project = {
  title: string;
  slug: string;
  tags: ProjectTag[];
  /** One-line headline fact. Shown as a badge on cards. */
  highlight?: string;
  short: string;
  problem: string;
  role: string;
  stack: string[];
  impact: string[];
  coverImage?: string;
  gallery?: string[];
  demoVideo?: string;
  links: ProjectLinks;
  confidentialityNote?: string;
};

/*
 * Evidence rule, same as the resume: every number and claim below is backed
 * by the repository, the live site, or the transcript. TheTripMan's numbers
 * were measured from the repo (33 test files, 362 passing tests, 40 API
 * routes, 13 Prisma models, about 28,700 lines of TypeScript in src). If the
 * code changes, measure again before changing a number here.
 *
 * Feather: no machine-learning claims. The forecasting services are not in a
 * repository I can show, so only the gateway, security and CI work is
 * described as mine.
 */
export const projects: Project[] = [
  {
    title: "TheTripMan (Booking and Payments Platform)",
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
      "Next.js 15 (App Router)",
      "TypeScript",
      "Tailwind + shadcn/ui",
      "Stripe (Checkout, PaymentIntents, signed webhooks)",
      "PostgreSQL (Neon) + Prisma",
      "Cal.com / FullCalendar / Google Calendar sync",
      "Resend (transactional email)",
      "Jest, React Testing Library, jest-axe",
      "Zod, bcrypt",
      "Vercel, GA4",
    ],
    impact: [
      "Replaced DM-and-phone bookings with a self-serve flow that takes payment up front, so a no-show no longer costs the business money.",
      "Wrote 362 automated tests across 33 files, including jest-axe accessibility checks.",
      "A booking confirms only when Stripe itself says the payment succeeded. The signed webhook, a server-side check when the customer returns from checkout, and an admin sync button share one atomic claim, so a missed webhook cannot leave a paid customer on pending and only one path sends the emails.",
      "Payments that cannot be applied, such as a second booking for a slot that is already taken, are refunded automatically under an idempotency key, so the business never keeps money for a ride it did not confirm.",
      "Built the authenticated admin dashboard (bcrypt-hashed login, Zod-validated input) the owner uses to run every reservation without calling me.",
      "Paid bookings send a Resend confirmation and create Google Calendar events for both sides, with no manual follow-up.",
      "Redesigned and relaunched the site in fall 2026, added a merch store on Stripe Checkout, and moved it onto thetripman.com.",
    ],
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
    title: "Feather (Capstone • AI Market Insights Platform)",
    slug: "capstone-ai-finance",
    tags: ["Web", "AI/ML"],
    highlight: "Ranked #1 of 50+ · still building",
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
    coverImage: "/images/feather/ft-1.webp",
    gallery: [
      "/images/feather/ft-1.webp",
      "/images/feather/ft-2.webp",
      "/images/feather/ft-3.webp",
      "/images/feather/ft-4.webp",
      "/images/feather/ft-5.webp",
      "/images/feather/ft-6.webp",
    ],
    // The old 2-minute demo video showed a previous build and a dead URL, so it
    // was removed. Add a fresh recording here when there is one.
    links: {
      caseStudy: "/projects/capstone-ai-finance",
      liveDemo: "https://www.feathertrade.org/",
    },
  },
  {
    title: "Bloom (Product • Cloud-Synced Life Planner)",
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
      "React 18 + TypeScript (Vite)",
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
    title: "Le Pathétique (BearHacks 2026 • AI Food Critic)",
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
      "Vercel",
    ],
    impact: [
      "Chained three separate AI services into one pipeline that turns a photo into spoken audio critique and three tiered recipes.",
      "Built a mock mode: started without API keys, the app runs on canned critiques and recipes, so a dead venue connection does not end the demo.",
      "Added a voice fallback: if a critic's ElevenLabs voice is unavailable, speech retries with a backup voice and the interface says so.",
      "Wrote 6 distinct critic personas with 13 hidden easter eggs so repeat use keeps finding new material.",
      "Went from empty repo to working multimodal demo in a single weekend, solo.",
    ],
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
      "A Vercel deployment exists but is still being cleaned up after the hackathon, so the DevPost entry is the source of truth.",
  },
  {
    title: "Puuffy (Bakery and Ice Cream Shop Website)",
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
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    impact: [
      "Took a business from no web presence at all to a site that carried it through opening, first as the only thing a customer could find and now as the place they check before walking in.",
      "Built the layout mobile-first and tuned it for Core Web Vitals, since a dessert shop is found on a phone far more often than on a desktop.",
      "Got the shop onto Google Search and Maps, so it turns up in local search rather than only for people already walking past it.",
      "Relaunched it the week the shop opened: real hours with a live open-or-closed badge computed in Toronto time, one-tap directions, calls and Uber Eats ordering, and LocalBusiness structured data so search shows the same name, address and hours as the Google listing.",
      "Audited the live site during the relaunch and found it was blocked from search engines and its signup form was silently dropping every email. Fixed both, upgraded a framework version with published security advisories, and removed personal contact details that were shipping to every visitor.",
      "Still on it: a QR-code menu for in-store scanning, and menu and content updates as the kitchen's offering settles.",
    ],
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
    title: "Formally (Prototype • Fitness and Habit Platform)",
    slug: "formally-prototype",
    tags: ["Web"],
    highlight: "Prototype · being rebuilt",
    short:
      "An early prototype of a fitness and habit platform: onboarding, programs, progress tracking, real-time chat, and an admin panel. Private while I rebuild it as a mobile app.",
    problem:
      "Fitness apps ask for a lot of configuration before they give you anything useful. The prototype tested how much of that setup could be deferred or removed entirely without losing the plan quality.",
    role:
      "Solo build. User flows, the component library, the Express API, and authentication.",
    stack: [
      "React",
      "Node.js / Express",
      "MongoDB (Mongoose)",
      "JWT auth + role-based access",
      "Socket.io",
      "Tailwind",
      "Docker Compose, GitHub Actions",
    ],
    impact: [
      "Built JWT authentication with role-based access for separate admin and member views.",
      "Added real-time messaging and group chats over Socket.io, plus an admin panel in English and Turkish.",
      "Ran the API and MongoDB with Docker Compose, and set up GitHub Actions to run the backend and frontend tests on Node 20 and 22, plus a lint job, on every push and pull request to main and dev.",
      "Built a reusable component library that became the starting point for how I structure interfaces in later projects.",
    ],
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
  },
];

export const projectSlugs = projects.map((p) => p.slug);
