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

export const projects: Project[] = [
  {
    title: "TheTripMan (Booking and Payments Platform)",
    slug: "thetripman",
    tags: ["Web", "Networking"],
    highlight: "Live · taking real payments",
    short:
      "A booking and payments platform I built and still run for a transportation business with a 1.7M-follower audience. Customers book and pay online through Stripe, and the owner manages every reservation from an admin dashboard instead of a phone.",
    problem:
      "The business had a large social following but no way to convert it. Bookings arrived through DMs and phone calls, payment happened in person, and nothing was tracked. They needed customers to browse services, reserve a time, and pay up front without a developer involved day to day.",
    role:
      "Sole developer. I own the product: design, frontend, API, database schema, Stripe integration, deployment, and the maintenance that follows. I still ship changes against live traffic.",
    stack: [
      "Next.js 15 (App Router)",
      "TypeScript",
      "Tailwind + shadcn/ui",
      "Stripe (checkout, webhooks)",
      "PostgreSQL (Neon) + Prisma",
      "Cal.com / FullCalendar / Google Calendar sync",
      "Resend (transactional email)",
      "GA4",
      "Vercel + CI",
    ],
    impact: [
      "Replaced a DM-and-phone booking process with a self-serve flow that takes payment at the time of booking, so the business stops chasing no-shows.",
      "Built the Stripe integration end to end, including webhook handling so a reservation is only confirmed once payment actually settles.",
      "Shipped an authenticated admin dashboard that turned scattered messages into one reservation list the owner can run the business from.",
      "Automated confirmation email and calendar invites, removing the manual follow-up that used to happen for every single booking.",
      "Running in production with real payments, which means the code has to keep working whether or not I am watching it.",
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
    tags: ["AI/ML", "Web"],
    highlight: "Ranked #1 of 50+ · still building",
    short:
      "A year-long capstone that became a real market insights platform: a live prediction model and simulation engine, portfolio and sector analysis, SEC risk extraction, and news sentiment. Judged first overall out of more than fifty projects at Sheridan's 2026 showcase, graded 97/100. The team kept going after graduation and is still building on it. I own the API gateway and the security work behind it.",
    problem:
      "Two problems, and the second one turned out to matter more. Prediction tools usually print a confident number and hide the error rate, so we built an evaluation layer that shows the evidence behind every forecast. Then, auditing the running service, I found the API trusted whatever identity the caller claimed in a header, which meant anyone could read or write any account.",
    role:
      "Team of four, two terms, one full academic year, and still running past it. I own the API gateway that now fronts the backend, the authentication and rate limiting inside it, and the security review of the whole system. Earlier in the project I owned the model evaluation layer and the API contract between the Python service and the React client.",
    stack: [
      "React 18 + TypeScript (Vite), TanStack Query, Zustand, Tailwind",
      "Vercel edge functions (API gateway)",
      "Firebase Auth (Google sign-in, JWKS token verification)",
      "FastAPI (Python) + SQLAlchemy reference service",
      "Google Cloud Run (three services)",
      "Supabase / Neon PostgreSQL with Row Level Security",
      "scikit-learn (SVR, Random Forest baselines)",
      "Alpha Vantage market data",
      "Docker, GitHub Actions CI/CD, Vitest and pytest",
    ],
    impact: [
      "Judged #1 out of 50+ capstone projects at the 2026 showcase, graded 97/100 in the final term, up from 94/100 at the prototype stage.",
      "Found and closed an authentication hole in the running service: the API trusted a client-supplied header as proof of identity, so any caller could read or write any account. I verified it against production before writing a line of the fix.",
      "Built the API gateway that now sits in front of the backend. It verifies Firebase ID tokens against Google's published signing keys, discards client-supplied identity, and rewrites user fields inside request bodies so a spoofed body cannot get past a verified header.",
      "Made the gateway an allowlist rather than a proxy: an unrecognised path returns 404 and never reaches the upstream, because a proxy that forwards anything is an open proxy wearing your domain and your TLS certificate.",
      "Implemented dual-window rate limiting, a short burst budget plus a longer sustained one, with counters in Postgres so every edge instance shares a single number instead of each keeping its own.",
      "Audited the database and found 12 tables with Row Level Security switched off, including user profiles holding emails and display names. Wrote the migration that enabled it and scoped the user tables to service role only.",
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
      "A complete, launched planner holding calendar, tasks, habits, notes, journal, goals, and a focus timer in one place. Sign in with Google and your data follows you: start something on your phone, finish it on your laptop, and keep working with no connection at all.",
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
      "Shipped a finished product, not a prototype: seven connected modules, three themes, custom accent colours, achievements, and an installable PWA build.",
      "Built an offline-first sync engine: writes land in local state immediately, then sync to Postgres on a debounce, so the interface never waits on the network.",
      "Wired Realtime subscriptions so a change on one device shows up on every other signed-in device, including theme and settings.",
      "Secured user data with Row Level Security across 10 Postgres tables, isolating every account at the database level rather than trusting client-side checks.",
      "Replaced streak counters with a forgiveness-based consistency score, because a single missed day should not erase two months of work.",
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
      "Hackathon judging happens in a loud room on unreliable Wi-Fi, and most AI demos die the moment an API call hangs. I wanted something genuinely fun that would still work if the network or an API key failed mid-presentation.",
    role:
      "Solo build over one weekend. Persona design, the Vision to Gemini to ElevenLabs pipeline, the interface, and the offline fallback mode.",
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
      "Built an offline mock mode that keeps the full demo working when the venue Wi-Fi or an API key fails, which is exactly what a live demo needs.",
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
    title: "Puffy (Patisserie Website)",
    slug: "puffy",
    tags: ["Web"],
    highlight: "Live at puuffy.ca · still on it",
    short:
      "The site for a boutique patisserie on Spadina in Toronto. I built it before the shop opened and still maintain it now that it has. Mobile-first, because nearly everyone finds a dessert shop on a phone.",
    problem:
      "A boutique patisserie preparing to open on Spadina, with nothing online at all. Before a shop opens it has no foot traffic to fall back on, so the site had to do the work a storefront window normally does: say what they make, where they will be, and when they open. The shop has since opened, and the site's job changed with it.",
    role:
      "Sole developer. Design, build, deployment, and the ongoing work since launch: content updates, the Google listing, and what comes next.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    impact: [
      "Took a business from no web presence at all to a site that carried it through opening, first as the only thing a customer could find and now as the place they check before walking in.",
      "Built the layout mobile-first, since a dessert shop is found on a phone far more often than a desktop.",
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
      // The brand is "Puffy"; the domain the owner bought is puuffy.ca. Both
      // spellings are correct, for different things.
      liveDemo: "https://www.puuffy.ca",
    },
    confidentialityNote:
      "The repository is private, so the live site is the source of truth.",
  },
  {
    title: "Formally (Prototype • Fitness and Habit Platform)",
    slug: "formally-prototype",
    tags: ["Web", "AI/ML"],
    highlight: "Design system groundwork",
    short:
      "An early product prototype exploring onboarding, habit tracking, and a reusable component system. Private while the product is still in development.",
    problem:
      "Fitness apps ask for a lot of configuration before they give you anything useful. The prototype tested how much of that setup could be deferred or removed entirely without losing the plan quality.",
    role:
      "Product and engineering. User flows, the component library, and the frontend architecture underneath it.",
    stack: [
      "React",
      "Node.js / Express",
      "MongoDB (Mongoose)",
      "JWT auth + role-based access",
      "Socket.io",
      "Tailwind",
      "Docker",
    ],
    impact: [
      "Designed an onboarding flow that gets a user to their first workout with far less setup than the apps it was compared against.",
      "Built a reusable component library that later became the starting point for how I structure interfaces in other projects.",
      "Scaffolded JWT authentication with role-based access so admin and member views could diverge safely.",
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
