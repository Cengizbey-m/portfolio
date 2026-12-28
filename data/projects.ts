/*
 * The ten boxes.
 *
 * Evidence rule, same as the resume: every number and claim below is backed by the repository, the live site or the
 * transcript. If the code changes, measure again before changing a number here.
 *
 * TheTripMan: measured from a clean checkout on 20 Dec 2026 (361 tests in 32 files, 40 API routes, 13 Prisma models,
 * about 28,700 lines of TypeScript).
 * Feather: no machine-learning claims. The forecasting services are not in a repository I can show, so only the
 * gateway, the security work and CI are described as mine.
 * Cited, LANdlord, Clear to Act: built with Claude Code as a coding assistant, and the pages say so, the same way the
 * READMEs do. No accuracy figure for Cited's answers until it is measured, and no claim that a real gaming cafe or a
 * real law firm runs the other two.
 */

export type Colours = {
  ground: string;
  type: string;
  /** Second ink for small signs and rules. It has to be readable on the ground. */
  accent: string;
};

export type Project = {
  slug: string;
  name: string;
  /** What it is, in a few words. */
  subtitle: string;
  /** The number on the cover. */
  no: number;
  /** What the drawing on the cover shows, for people who cannot see it. */
  drawing: string;
  colours: Colours;
  /** The square on the cover, like an age rating: a letter, a word, and what it stands for. */
  mark: { letter: string; word: string; means: string };

  // The back of the box
  claim: string;
  short: string;
  mine: string;
  proof: string;
  builtWith: string[];

  // The page inside
  problem: string;
  points: string[];
  facts: { role: string; kind: string; status: string; since: string };
  run: [label: string, value: string][];
  /** From the git log. Newest last. */
  history: { date: string; when?: string; title: string }[];
  links: {
    live?: { label: string; href: string };
    code?: string;
    more?: { label: string; href: string };
  };
  /** Said plainly wherever an AI coding assistant did a large share of the typing. */
  assistant?: string;
  /** Why something cannot be seen, or what does not work yet. */
  note?: string;
};

const WITH_CLAUDE = "Built in December 2026 with Claude Code as a coding assistant. The README says the same.";

export const projects: Project[] = [
  {
    slug: "thetripman",
    name: "TheTripMan",
    subtitle: "Booking and payments platform",
    no: 1,
    drawing: "A microphone whose cable turns into a road, with a red car driving out of it.",
    colours: { ground: "#0a4a52", type: "#f7ecd6", accent: "#f2b134" },
    mark: { letter: "L", word: "Live", means: "Customers pay on it today." },
    claim: "Bookings used to be a phone full of messages",
    short:
      "A transportation brand with an audience of 1.7M followers took its bookings by Instagram message and phone call. Now people book and pay on thetripman.com, and the owner runs every ride from an admin page.",
    mine: "All of it, alone, since August 2025: design, API, database, Stripe, deployment, and the support that comes after.",
    proof: "361 automated tests run on every push. A booking confirms only when Stripe itself reports that it was paid.",
    builtWith: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Stripe"],
    problem:
      "The business had reach but no way to turn it into bookings. Requests arrived as messages and calls, payment happened in person or not at all, and nothing was written down where anyone could search it. Every reservation cost the owner a conversation, and a no-show cost real money.",
    points: [
      "Replaced bookings by message and phone with a page where customers book and pay up front, so a no-show no longer costs the business money.",
      "A booking confirms only when Stripe says the payment succeeded. The signed webhook, a check when the customer comes back from checkout, and a sync button for the admin share one atomic claim, so a missed webhook cannot leave a paid customer waiting.",
      "Money that cannot be used, such as a second payment for a slot that is gone, is refunded by itself under an idempotency key.",
      "Built the admin dashboard the owner uses to run every reservation without calling me.",
      "Paid bookings send a confirmation and create Google Calendar events, with nothing left to do by hand.",
      "Wrote 361 tests in 32 files, accessibility checks included, and set up CI: types, lint and every test on each push.",
      "Relaunched the site in fall 2026 with a merch store, on thetripman.com.",
    ],
    facts: { role: "Solo", kind: "Commercial", status: "Live, taking real payments", since: "Since Aug 2025" },
    run: [
      ["Runtime", "Node.js 20.9 or newer"],
      ["Database", "PostgreSQL (Neon in production)"],
      ["Services", "Stripe, Resend, Google Calendar"],
      ["Size", "About 28,700 lines of TypeScript, 40 API routes, 13 tables"],
    ],
    history: [
      { date: "2025-10-24", title: "First commit: the booking flow on Next.js, Prisma and PostgreSQL" },
      { date: "2025-11-09", title: "Admin dashboard behind its own sign-in, ready for launch" },
      { date: "2026-02-07", title: "Stripe pricing, and no booking confirms until it is paid" },
      { date: "2026-06-26", title: "Every booking shown in its own time zone, for the Europe tour" },
      { date: "2026-09-29", title: "Relaunched thetripman.com: brand site, merch store, a full security pass" },
      { date: "2026-10-19", title: "Same-day bookings, and paid bookings no longer depend on the webhook alone" },
      { date: "2026-12-22", title: "CI on every push: types, lint and all 361 tests" },
    ],
    links: { live: { label: "Open thetripman.com", href: "https://www.thetripman.com" } },
    note: "The code is private, because it is a running business. The screenshots show no customer data.",
  },
  {
    slug: "capstone-ai-finance",
    name: "Feather",
    subtitle: "Market insights, a team capstone",
    no: 2,
    drawing: "A quill made of red and green candlesticks, growing out of a price chart.",
    colours: { ground: "#f3e2bd", type: "#0f1b2d", accent: "#a92f1d" },
    mark: { letter: "1", word: "of 50+", means: "Ranked first at the 2026 capstone showcase." },
    claim: "First of more than fifty, and a hole I closed on the way",
    short:
      "Market and sector views, what-if portfolios and news sentiment, built by a team of four over a full year at Sheridan. Graded 97 out of 100.",
    mine: "The API gateway and the security review. The live API believed any identity a caller sent. I proved it, then built the gateway that checks it.",
    proof: "Found 12 tables without row level security and wrote the migration. Brought CI back after months of red: 129 lint errors and 5 failing tests.",
    builtWith: ["Vercel Edge", "TypeScript", "FastAPI", "Firebase Auth", "PostgreSQL"],
    problem:
      "Partway through the year I tested the running service instead of reading its code, and found that the API trusted whatever identity the caller put in a header. Anyone could read or write any account. Fixing it properly meant putting a gateway in front of the backend, and that became the part I owned.",
    points: [
      "Ranked first of more than fifty capstone projects at the 2026 showcase, graded 97/100 in the final term.",
      "Found an authentication hole in the running service and proved it against production with curl before writing a line of the fix.",
      "Built the gateway in front of the backend. It verifies Firebase ID tokens against Google's published keys, throws away any identity the client sends, and rewrites the user fields inside request bodies.",
      "Made the gateway an allowlist: a path it does not know gets a 404 and never reaches the backend.",
      "Rate limiting with a short burst budget and a longer one, counted in Postgres so that every edge instance shares the same numbers.",
      "Audited the database, found 12 tables with row level security switched off, and wrote the migration for them.",
      "Repaired a CI pipeline that had failed on every run for months, then cleared the 129 lint errors and 5 test failures behind it.",
      "Wrote the team's security plan, with a command for every finding so that anyone can repeat it.",
    ],
    facts: { role: "Gateway and security, team of four", kind: "Capstone, full year", status: "Ranked 1st of 50+", since: "Since Nov 2025" },
    run: [
      ["Services", "Three on Google Cloud Run, Firebase Auth, PostgreSQL"],
      ["Data", "An Alpha Vantage key"],
      ["To look around", "Guest mode opens the Market page"],
    ],
    history: [
      { date: "2025-11-13", title: "First commit of the team repository" },
      { date: "2026-06-29", title: "Google and guest sign-in; the what-if portfolio" },
      { date: "2026-07-10", title: "Rate limiting, and the first draft of the security plan" },
      { date: "2026-07-29", title: "Two sign-in flaws fixed, the gateway goes in front" },
      { date: "2026-07-30", title: "Row level security migration for the 12 open tables" },
      { date: "2026-08", when: "Summer 2026", title: "Ranked first of 50+ at the capstone showcase" },
    ],
    links: {
      live: { label: "Open feathertrade.org", href: "https://www.feathertrade.org/" },
      more: { label: "The early version", href: "https://github.com/Cengizbey-m/Feather-early" },
    },
    note: "The team repository is private. The early version I started alone in fall 2025 is public.",
  },
  {
    slug: "cited",
    name: "Cited",
    subtitle: "AI agent for Canadian compliance law",
    no: 3,
    drawing: "An owl with quotation marks for eyes. On its chest stands a sentence of the privacy act, with the deadline marked.",
    colours: { ground: "#f2b134", type: "#0f1b2d", accent: "#0f1b2d" },
    mark: { letter: "O", word: "Open", means: "Open source. Read every line." },
    claim: "It has to show the section, or it says nothing",
    short:
      "Ask about Canadian privacy or anti-money-laundering law in plain words. Cited finds the sections, drafts an answer, and lets plain code check every citation, quote and number before anyone sees it.",
    mine: "Solo, in December 2026, with Claude Code as a coding assistant.",
    proof: "1,042 sections, 56 labelled questions, 119 tests. The right section is in the top 8 for 84% of them, against 52% for keyword search.",
    builtWith: ["Python", "LangGraph", "FastAPI", "MCP", "Docker"],
    problem:
      "Language models sound just as sure when they are right as when they made up a deadline, and a compliance team cannot work with that. The question was how to build an agent that cannot hand over an answer the law does not support.",
    points: [
      "Cut 1,042 citable sections out of the acts and regulations, straight from Justice Canada's open XML.",
      "Measured the search on 56 labelled questions: embeddings put the right section in the top 8 for 84%, rank fusion for 73%, keyword search for 52%. The fusion was supposed to win and did not, so it is not the default.",
      "Three checks in plain code, no model involved: every cited section was found, every quote appears word for word, every number appears in the cited text.",
      "A draft that fails gets one more try with a note on what was wrong. After a second failure the run waits for a person.",
      "119 tests, some with models that obey a planted order or invent a quote, a deadline or a section. The checks have to stop each one.",
      "CI grades the search and fails below 70% in the top 5, then builds the container and runs a real search inside it.",
    ],
    facts: { role: "Solo", kind: "Open source", status: "Public, search is live", since: "Dec 2026" },
    run: [
      ["Runtime", "Python 3.12, or the Docker image"],
      ["Search and checks", "No model needed"],
      ["Answers", "Any OpenAI-compatible model, also a local one"],
      ["Ways in", "A web page, a REST API, or an MCP client such as an editor"],
    ],
    history: [
      { date: "2026-12-20", title: "First working agent: sections, search, the three checks, a person at the end" },
      { date: "2026-12-22", title: "Public on GitHub, CI green on the first push" },
      { date: "2026-12-27", title: "A page to ask on: the draft on a legal pad, the act beside it" },
      { date: "2026-12-27", title: "Live, with limits for strangers and locked packages" },
    ],
    links: {
      live: { label: "Search the law", href: "https://askcited.vercel.app" },
      code: "https://github.com/Cengizbey-m/Cited",
    },
    assistant: WITH_CLAUDE,
    note: "The live page finds sections and checks quotes. No language model is connected to it at the moment, so it does not write answers.",
  },
  {
    slug: "landlord",
    name: "LANdlord",
    subtitle: "Runs the floor of a gaming cafe",
    no: 4,
    drawing: "A motel key at night. Its bit is a network plug, and the red tag says PC 7.",
    colours: { ground: "#3f2450", type: "#f7ecd6", accent: "#f2b134" },
    mark: { letter: "O", word: "Open", means: "Open source. Read every line." },
    claim: "Two people press Start. One session starts.",
    short:
      "Who is on PC 7, how long do they have, and what do they owe? LANdlord answers all three for a gaming cafe, shows every player a countdown, and locks the PC when the time is up.",
    mine: "Solo, in December 2026, with Claude Code as a coding assistant.",
    proof: "On every push, CI runs it on Kubernetes, ships an update, ships a broken release and rolls it back. One failed request fails the build.",
    builtWith: ["TypeScript", "Fastify", "React", "PostgreSQL", "Kubernetes"],
    problem:
      "Two staff and twenty PCs are a race condition waiting to happen: two people press Start on the same machine, a server restarts in the middle of a session, a PC loses the network with twenty minutes paid. The system had to stay correct through all of it, and deploy without anyone noticing.",
    points: [
      "Two counters pressing Start together cannot book one PC twice: a partial unique index allows one open session per station, and the second request gets a clear no.",
      "The server keeps no state. A station's status is worked out from the database and the clock on every read, so any copy can answer and a restart loses nothing.",
      "Changes arrive without polling: each one sends a PostgreSQL NOTIFY inside its transaction, and every copy of the server passes it on to its screens.",
      "Each PC is told how many seconds are left instead of a time of day, because its clock may be wrong. If the server disappears, the player keeps playing until the last known end, and then the PC locks.",
      "Pressing End twice costs once, prices are whole cents, and a session keeps the rate it started with.",
      "CI starts two copies on a fresh cluster, updates them, breaks one release and rolls it back while a client keeps asking for its time.",
    ],
    facts: { role: "Solo", kind: "Open source", status: "Public, with a live demo", since: "Dec 2026" },
    run: [
      ["To try it", "npm run demo, nothing else to install"],
      ["Runtime", "Node.js 24"],
      ["In earnest", "PostgreSQL, with Docker or Kubernetes"],
      ["On each PC", "A small Python agent without dependencies"],
    ],
    history: [
      { date: "2026-12-20", title: "First version: counter, kiosk, billing with HST, the agent on each PC" },
      { date: "2026-12-22", title: "Public on GitHub, and the Kubernetes test passes in CI" },
      { date: "2026-12-27", title: "The counter becomes a motel at night" },
      { date: "2026-12-27", title: "A public demo: the whole floor in the browser" },
      { date: "2026-12-27", title: "A visitor of the demo stays at one copy of the server" },
    ],
    links: {
      live: { label: "Run the counter", href: "https://lan-lord.vercel.app" },
      code: "https://github.com/Cengizbey-m/LANdlord",
    },
    assistant: WITH_CLAUDE,
  },
  {
    slug: "clear-to-act",
    name: "Clear to Act",
    subtitle: "Conflict checks for a law firm",
    no: 5,
    drawing: "A playing card with a bearded king in sunglasses. One half holds the file of the client, the other half the file of the opponent.",
    colours: { ground: "#a92f1d", type: "#f7ecd6", accent: "#f2b134" },
    mark: { letter: "D", word: "Demo", means: "One click makes you a lawyer." },
    claim: "Are we already working for the other side?",
    short:
      "Every law firm has to ask that before it takes a new client. Clear to Act searches everyone the firm has ever dealt with, explains each match in one sentence, and keeps the matter closed until a person has answered every open question.",
    mine: "Solo, in December 2026, with Claude Code as a coding assistant. The rules follow the Model Code of the Federation of Law Societies of Canada.",
    proof: "82 tests, one of them with 5,000 random typing mistakes, on SQL Server 2022 in CI. A search among 100,000 names takes 3.5 ms at the median.",
    builtWith: ["C#", ".NET 10", "ASP.NET Core", "SQL Server", "React"],
    problem:
      "A firm may not act against its own client, not even in an unrelated matter, unless both agree. The names that would tell are in old files, spelled three different ways. A typing mistake must not hide a conflict, and nobody reads a list with a hundred false alarms.",
    points: [
      "Finds a name in spite of a typing mistake without reading the whole table: every word is stored with each version of it that lacks one letter, so the database answers from an index.",
      "Tells people from companies: \"Jane Smyth\" is Jane Smith, \"John Smith\" is not, and numbered companies have to match digit by digit.",
      "Two lawyers can propose both sides of one dispute at the same moment. Whatever adds or clears a matter takes one lock in the database, and a test sends twelve such proposals at once.",
      "Searches again before a matter is opened, because the firm kept taking clients in the meantime.",
      "A confidential matter stays confidential: colleagues learn that there is a conflict, and the server never sends them with whom.",
      "The history is final. A trigger in the database refuses to change or delete an entry.",
    ],
    facts: { role: "Solo", kind: "Personal project", status: "Live demo", since: "Dec 2026" },
    run: [
      ["Runtime", ".NET 10 and Node.js 24"],
      ["To try it", "The demo brings its own SQLite database"],
      ["In earnest", "SQL Server 2022"],
    ],
    history: [
      { date: "2026-12-27", title: "First version: names, rules, API, page, and tests on SQL Server" },
      { date: "2026-12-27", title: "A demo for everybody: one click to enter, an own copy of the firm for each visitor" },
      { date: "2026-12-27", title: "The demo no longer forgets a visitor when another copy of the server answers" },
    ],
    links: { live: { label: "Enter the firm", href: "https://clear-to-act.vercel.app" } },
    assistant: WITH_CLAUDE,
    note: "The firm in the demo and everyone in it are invented. The repository is private for now.",
  },
  {
    slug: "bloom",
    name: "Bloom",
    subtitle: "A planner that works offline",
    no: 6,
    drawing: "A pink flower that is also a clock, with leaves around it.",
    colours: { ground: "#0e4f3f", type: "#f7ecd6", accent: "#f4a9b8" },
    mark: { letter: "L", word: "Live", means: "Free, in any browser." },
    claim: "Keeps planning when the Wi-Fi gives up",
    short:
      "Calendar, tasks, habits, notes, goals and a focus timer in one place. Every change is saved on the device first and goes to the cloud when there is one, so your day follows you from the phone to the laptop.",
    mine: "Sole developer and designer since April 2026: the data model, the sync, sign-in, and every screen.",
    proof: "559 unit tests, 30 browser runs with accessibility checks on computer and phone, and row level security on all 23 tables.",
    builtWith: ["React", "TypeScript", "Supabase", "PostgreSQL", "PWA"],
    problem:
      "Planners either sync well and feel like office software, or feel nice and lose your data between two devices. I wanted one that does neither, and that does not punish you for missing a day.",
    points: [
      "Every change lands on the device at once and waits in a saved queue until the cloud has it. The first version of the sync lost data, so I threw it out and wrote this one.",
      "A change on one device shows up on the others that are signed in, settings included.",
      "Row level security on all 23 tables: the database itself keeps accounts apart, whatever the page asks for.",
      "Reminders arrive while Bloom is closed, sent by a timer in the database and an edge function.",
      "A calendar with 8,000 events draws in 1.3 ms. It used to take 21.",
      "Automated accessibility checks found 42 faults in December. Now they find none.",
      "Reads calendars from Google, Apple and Outlook, and gives them a link back.",
    ],
    facts: { role: "Solo", kind: "Product", status: "Live", since: "Since Apr 2026" },
    run: [
      ["To use it", "Any browser; it installs like an app"],
      ["Account", "Google sign-in, or none at all"],
      ["Network", "Optional"],
      ["Behind it", "Supabase: PostgreSQL, sign-in, realtime, edge functions"],
    ],
    history: [
      { date: "2026-04-12", title: "First release: calendar, tasks, notes and cloud sync" },
      { date: "2026-04-22", title: "Version 1.0: profiles, a focus timer, new phone navigation" },
      { date: "2026-07-07", title: "The sync, written again after the first one lost data" },
      { date: "2026-12-24", title: "Calendar, notes, journal and focus timer rebuilt" },
      { date: "2026-12-26", title: "Reminders that come when Bloom is closed, and browser tests in the repository" },
      { date: "2026-12-27", title: "1,041 thoughts for the day, and nobody stays signed in forever" },
    ],
    links: { live: { label: "Open Bloom", href: "https://bloom-cal.vercel.app" } },
    note: "The repository is private while Bloom gets ready for the app stores.",
  },
  {
    slug: "puffy",
    name: "Puuffy",
    subtitle: "Bakery and ice cream on Spadina",
    no: 7,
    drawing: "An ice cream cone with a cloud for a scoop, a cherry on top and sprinkles all around.",
    colours: { ground: "#f4a9b8", type: "#0f1b2d", accent: "#0f1b2d" },
    mark: { letter: "L", word: "Live", means: "Check it before you walk in." },
    claim: "Open online before the doors were",
    short:
      "The website of Puuffy Bakery & Ice Cream on Spadina in Toronto: the menu, directions, ordering, and a sign that knows if the shop is open. Made for phones first, because that is where people look for dessert.",
    mine: "Everything since May 2026: design, build, launch, the Google listing, and the changes ever since.",
    proof: "My own check of the live site found it hidden from Google and its form losing every email. Both are fixed.",
    builtWith: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
    problem:
      "A bakery about to open, with nothing online. A shop that is not open yet has no one walking past it either, so the site had to do the work of a window: say what they make, where they will be, and when.",
    points: [
      "Took the shop from no website to one that carried it through its opening and is now where people check the hours.",
      "The open or closed sign follows Toronto time, and directions, calls and ordering are one tap away.",
      "Got the shop onto Google Search and Maps, with the same name, address and hours everywhere.",
      "Checked the live site during the relaunch and repaired what I found: hidden from search engines, a form that dropped every email, an old framework version with known holes, and private contact details in the page.",
    ],
    facts: { role: "Solo", kind: "Commercial", status: "Live at puuffy.ca", since: "Since May 2026" },
    run: [
      ["To use it", "A phone, mostly"],
      ["Appetite", "Recommended"],
      ["Behind it", "Next.js on Vercel, live with every push"],
    ],
    history: [
      { date: "2026-05-01", title: "The site before the shop" },
      { date: "2026-10-04", title: "Relaunched for the open shop: hours, open sign, ordering" },
      { date: "2026-10-15", title: "Redesigned around the new photo shoot" },
      { date: "2026-11-03", title: "Security updates for Next.js and React" },
    ],
    links: { live: { label: "Open puuffy.ca", href: "https://www.puuffy.ca" } },
    note: "The repository is private. The live site is the thing to look at.",
  },
  {
    slug: "le-pathetique",
    name: "Le Pathétique",
    subtitle: "AI food critic, BearHacks 2026",
    no: 8,
    drawing: "A critic with a red beret, a monocle and a moustache made of a croissant. He gives no stars.",
    colours: { ground: "#2b5fa3", type: "#f7ecd6", accent: "#f2b134" },
    mark: { letter: "J", word: "Jam", means: "One weekend, one person." },
    claim: "Show him your dinner and regret it",
    short:
      "Take a photo of what you cooked. A French critic reviews it out loud, and then gives you three recipes to make up for it.",
    mine: "Solo, in one weekend at BearHacks 2026: the critics, the pipeline, the page.",
    proof: "Three AI services behind each other, and a mode without any of them for the moment the Wi-Fi of the venue dies. The code is public.",
    builtWith: ["Next.js", "TypeScript", "Cloud Vision", "Gemini", "ElevenLabs"],
    problem:
      "A hackathon is judged in a loud room on shared Wi-Fi, and an AI demo is only as reliable as the services behind it. I wanted something funny that I could still show if none of them answered.",
    points: [
      "One pipeline from a photo to a spoken review and three recipes: Google Cloud Vision, Gemini, ElevenLabs.",
      "Without API keys the app runs on reviews written beforehand, so a dead connection does not end the demo.",
      "If the voice of a critic is not available, another one takes over and the page says so.",
      "Six critics, each with a character of their own, and 13 hidden jokes.",
    ],
    facts: { role: "Solo", kind: "Hackathon", status: "Finished", since: "Apr 2026" },
    run: [
      ["Runtime", "Node.js, npm run dev"],
      ["Keys", "Cloud Vision, Gemini, ElevenLabs, or none"],
      ["Ego", "Optional, and at risk"],
    ],
    history: [
      { date: "2026-04-25", title: "Built at BearHacks 2026. The theme: Break the Norm" },
      { date: "2026-04-26", title: "Phone layout and a print layout, just before judging" },
      { date: "2026-12-22", title: "Security update for Next.js" },
    ],
    links: {
      code: "https://github.com/Cengizbey-m/Le-Pathetique",
      more: { label: "The Devpost entry", href: "https://devpost.com/software/le-pathetique" },
    },
    note: "There is no live version. The code is public, and the Devpost entry has the story and more pictures.",
  },
  {
    slug: "formally-prototype",
    name: "Formally",
    subtitle: "Fitness tracker, second try",
    no: 9,
    drawing: "A clipboard with strong arms, sweating over its own checklist: squat, water, protein. Rest is not ticked.",
    colours: { ground: "#ee7b30", type: "#0f1b2d", accent: "#0f1b2d" },
    mark: { letter: "D", word: "In dev", means: "Not out yet." },
    claim: "The first one taught me what to cut",
    short:
      "The first Formally was a website with training programs, progress charts, chat and an admin panel. The second one is a phone app, started from zero, that asks for less before it helps.",
    mine: "Solo: the flows, the API and sign-in of the first version, the plan and the foundation of the second.",
    proof: "The pictures are from the first version. The second one has a backend, a brand and a written plan, and nothing in the stores.",
    builtWith: ["Expo", "React Native", "Supabase", "Express", "MongoDB"],
    problem:
      "Fitness apps ask for a lot before they give anything back. The first version tested how much of that setup could wait, or go.",
    points: [
      "Sign-in with roles, so that members and admins see different things.",
      "Messages and group chats in real time over Socket.io, and an admin panel in English and Turkish.",
      "API and database in Docker Compose, with tests on two versions of Node.js for every pull request.",
      "Started again in July 2026: an Expo app, a Supabase backend, and a plan for every phase.",
    ],
    facts: { role: "Solo", kind: "Product", status: "In development", since: "Since Aug 2025" },
    run: [
      ["First version", "Node.js, MongoDB, Docker Compose"],
      ["Second version", "Expo and a Supabase project"],
    ],
    history: [
      { date: "2025-08-04", title: "The first version: React, Express and MongoDB" },
      { date: "2026-02-13", title: "Social features and steadier sign-in" },
      { date: "2026-07-02", title: "The second version begins, from zero" },
    ],
    links: {},
    note: "Both repositories are private while the second version is in the works.",
  },
  {
    slug: "this-site",
    name: "This site",
    subtitle: "Ten boxes on a shelf",
    no: 10,
    drawing: "Two hands holding a handheld console. Its screen shows this same cover, and in it the cover again.",
    colours: { ground: "#16293f", type: "#f7ecd6", accent: "#f2b134" },
    mark: { letter: "L", word: "Live", means: "You are holding it." },
    claim: "Every cover is a program",
    short:
      "The ten covers are drawings written in code and printed by a script. The sky follows the real sun over Toronto, the barcodes can be scanned, and the resume PDF comes out of the same file as the page.",
    mine: "Design, words and code. The later versions, this one included, with Claude Code as a coding assistant.",
    proof: "The code is public, and every version of the site is written up in the patch notes with what changed and why.",
    builtWith: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Playwright"],
    problem:
      "Most portfolios can be swapped for each other. This one had to be impossible to mistake for anyone else's, and still let a recruiter find the resume in one click.",
    points: [
      "Covers, skyline and windows are drawn in JavaScript. A script opens them in a browser, prints them and packs the pictures.",
      "Day and night come from the position of the sun over Toronto, worked out before the page is painted for the first time.",
      "The shelf is CSS 3D and works with a mouse, a finger, or the arrow keys alone.",
      "One data file drives the resume page, the print view and the PDF.",
      "Tests in a real browser check every page for accessibility faults, on computer and phone size.",
    ],
    facts: { role: "Solo", kind: "Portfolio", status: "You are on it", since: "Since Dec 2025" },
    run: [
      ["Runtime", "Node.js 24"],
      ["Start", "npm install, npm run dev"],
      ["Print the covers", "npm run covers"],
    ],
    history: [], // the site's own history is on /patch-notes
    links: { code: "https://github.com/Cengizbey-m/portfolio", more: { label: "Patch notes", href: "/patch-notes" } },
    assistant: "The later versions, this one included, were built with Claude Code as a coding assistant.",
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

/** The printed cover, as art/print.mjs makes it: three sizes in AVIF, and one in WebP for browsers that cannot read AVIF. */
export const cover = (slug: string) => ({
  avif: [320, 480, 640, 960].map((w) => `/covers/${slug}-${w}.avif ${w}w`).join(", "),
  webp: `/covers/${slug}-640.webp`,
});
