import {
  Award,
  Beaker,
  Box,
  CheckCircle2,
  Code2,
  Eye,
  GitBranch,
  Lock,
  Network,
  Rocket,
  Search,
  Shield,
  Users,
  type LucideIcon,
} from "lucide-react";

/**
 * Per-project achievements: real milestones, written like Steam achievement
 * descriptions. Locked ones are true goals that have not happened yet, so the
 * "X of Y" progress on the profile means something.
 */
export type ProjectAchievement = {
  id: string;
  title: string;
  body: string;
  icon: LucideIcon;
  unlocked: boolean;
};

export const projectAchievements: Record<string, ProjectAchievement[]> = {
  thetripman: [
    { id: "tm-shipped", title: "Goes Live", body: "Deployed to production. Real customers book and pay on it.", icon: Rocket, unlocked: true },
    { id: "tm-stripe", title: "Money Moves", body: "A booking confirms only when Stripe itself says the payment succeeded. A payment that cannot be applied is refunded automatically.", icon: CheckCircle2, unlocked: true },
    { id: "tm-tests", title: "361 Green", body: "361 automated tests across 32 files, jest-axe accessibility checks included.", icon: Beaker, unlocked: true },
    { id: "tm-ci", title: "Gatekeeper", body: "CI runs type checks, lint and every test on each push.", icon: GitBranch, unlocked: true },
    { id: "tm-admin", title: "Made Myself Optional", body: "An admin dashboard so the owner runs daily operations without calling me.", icon: Code2, unlocked: true },
    { id: "tm-open", title: "Open the Garage", body: "Production code stays private out of respect for the business.", icon: Lock, unlocked: false },
  ],
  "capstone-ai-finance": [
    { id: "ca-first", title: "First Place", body: "Judged #1 out of 50+ projects at Sheridan's 2026 capstone showcase. Graded 97/100.", icon: Award, unlocked: true },
    { id: "ca-authfix", title: "Found the Hole", body: "The API trusted a header as proof of identity. I proved it against production, then built the gateway that fixes it.", icon: Shield, unlocked: true },
    { id: "ca-rls", title: "Twelve Tables Later", body: "Found 12 tables with Row Level Security switched off and wrote the migration that turns it on.", icon: Lock, unlocked: true },
    { id: "ca-ci", title: "Green Again", body: "Revived a CI pipeline that had failed on every run for months, then cleared 129 lint errors and 5 test failures.", icon: Beaker, unlocked: true },
    { id: "ca-api", title: "Contract Driven", body: "Defined the API between the Python service and the React client so neither half of the team sat blocked.", icon: Box, unlocked: true },
    { id: "ca-team", title: "Team Player", body: "A full year with a team of four: Scrum sprints in Jira, shared repos, and the coordination that makes it work.", icon: Users, unlocked: true },
  ],
  cited: [
    { id: "ct-ingest", title: "Straight From the Source", body: "1,042 sections cut from Justice Canada's own XML, not from a scraped copy.", icon: Box, unlocked: true },
    { id: "ct-eval", title: "Measured, Not Guessed", body: "56 labelled questions decided the search method. The favourite lost.", icon: Search, unlocked: true },
    { id: "ct-checks", title: "Trust Nothing", body: "Three plain-code checks stand between the model and the user.", icon: Shield, unlocked: true },
    { id: "ct-ci", title: "Graded on Every Push", body: "CI fails if the right section drops out of the top 5 too often.", icon: GitBranch, unlocked: true },
    { id: "ct-real", title: "Meet a Real Model", body: "Run the answer evaluation against a real language model and publish the number.", icon: Beaker, unlocked: false },
  ],
  landlord: [
    { id: "ll-race", title: "One Seat Per Player", body: "Two counters, one station, one winner. The database decides.", icon: Lock, unlocked: true },
    { id: "ll-live", title: "No Polling", body: "LISTEN/NOTIFY and WebSocket keep every screen in step.", icon: Network, unlocked: true },
    { id: "ll-offline", title: "Unplugged", body: "A PC that loses the network keeps the player's paid time, then locks on schedule.", icon: Shield, unlocked: true },
    { id: "ll-rollout", title: "Nobody Noticed", body: "CI ships an update, a broken release and a rollback with zero failed requests.", icon: GitBranch, unlocked: true },
    { id: "ll-venue", title: "Opening Night", body: "Run a real venue's floor on it.", icon: Rocket, unlocked: false },
  ],
  bloom: [
    { id: "bl-product", title: "Product From Scratch", body: "Designed and shipped a full life planner, solo. Live right now.", icon: Rocket, unlocked: true },
    { id: "bl-focus", title: "Sync That Disappears", body: "Offline-first writes, debounced cloud sync, realtime across every signed-in device.", icon: Eye, unlocked: true },
    { id: "bl-rls", title: "Locked at the Database", body: "Row Level Security on all 19 Postgres tables. A frontend bug cannot leak another account.", icon: Shield, unlocked: true },
    { id: "bl-rewrite", title: "Second Draft", body: "Rewrote the sync engine after the first one lost data, and said so.", icon: Code2, unlocked: true },
    { id: "bl-ship", title: "Everywhere at Once", body: "Public launch on web, iOS, and Android.", icon: Network, unlocked: false },
  ],
  puffy: [
    { id: "pf-client", title: "Ready Before Opening Day", body: "Designed and shipped the website for a Toronto bakery before its doors opened.", icon: Rocket, unlocked: true },
    { id: "pf-mobile", title: "Mobile-First", body: "Designed at phone width first, because that is where local customers actually look.", icon: Eye, unlocked: true },
    { id: "pf-local", title: "Found on Google", body: "On Google Search and Maps, with structured data that matches the shop's listing.", icon: Network, unlocked: true },
    { id: "pf-qr", title: "Scan to Order", body: "A QR-code menu for in-store scanning.", icon: Code2, unlocked: false },
  ],
  "le-pathetique": [
    { id: "lp-shipped", title: "Solo Hack Shipped", body: "Built, shipped, and demoed at BearHacks 2026, solo, in one weekend.", icon: Rocket, unlocked: true },
    { id: "lp-multimodal", title: "Multimodal in One Shot", body: "Gemini Flash handled vision and creative writing in a single call.", icon: Beaker, unlocked: true },
    { id: "lp-resilient", title: "Wi-Fi Will Not Stop Me", body: "Started without API keys, a mock mode runs the demo on canned critiques and recipes.", icon: Shield, unlocked: true },
    { id: "lp-personas", title: "13 Easter Eggs", body: "Six critic personas, thirteen hidden easter eggs.", icon: Award, unlocked: true },
    { id: "lp-deploy", title: "Doors Open", body: "Put it back online for anyone to try.", icon: Eye, unlocked: false },
  ],
  "formally-prototype": [
    { id: "fm-auth", title: "Locked Down", body: "JWT auth with role-based access for separate admin and member views.", icon: Shield, unlocked: true },
    { id: "fm-ci", title: "Two Nodes Green", body: "GitHub Actions runs the tests on Node 20 and 22 on every push.", icon: CheckCircle2, unlocked: true },
    { id: "fm-design", title: "Design System Seed", body: "A reusable component library that outlived the prototype it was built for.", icon: Code2, unlocked: true },
    { id: "fm-next", title: "Second Life", body: "Ship the mobile rebuild.", icon: Rocket, unlocked: false },
  ],
  "this-site": [
    { id: "ts-real", title: "Every Number Has a Source", body: "Activity, badges and the level come from git and real dates.", icon: Search, unlocked: true },
    { id: "ts-quiet", title: "Quiet by Default", body: "No sound until you ask for it, no intro to sit through.", icon: Eye, unlocked: true },
    { id: "ts-pdf", title: "One Source of Truth", body: "The resume PDF is printed from the same data as the page.", icon: Box, unlocked: true },
    { id: "ts-rebuilt", title: "Fourth Time's the Charm", body: "Four redesigns in a year, all in the patch notes.", icon: Code2, unlocked: true },
  ],
};

export function achievementProgress(slug: string) {
  const list = projectAchievements[slug] ?? [];
  return { unlocked: list.filter((a) => a.unlocked).length, total: list.length };
}
