/**
 * Skills, with receipts instead of self-ratings.
 *
 * Every skill lists where I actually used it: a project slug from
 * data/projects.ts (rendered as a link to its case study), "coursework" for
 * something I only did in class at Sheridan, or "certificate" when a course
 * certificate backs it. A dot-out-of-five rating says nothing a recruiter can
 * check; a link to the project does.
 *
 * Rule, same as the resume: nothing goes in here without a project or the
 * transcript behind it. Only list a project where *I* wrote that part. On
 * Feather that means the gateway, the security work and CI, not the team's
 * React frontend or the forecasting services.
 */

export type Receipt = string; // project slug, "coursework" or "certificate"

export type Skill = { name: string; where: Receipt[] };

export type SkillGroup = {
  id: string;
  title: string;
  skills: Skill[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    title: "Frontend",
    skills: [
      { name: "React", where: ["thetripman", "bloom", "le-pathetique"] },
      { name: "Next.js", where: ["thetripman", "puffy", "le-pathetique"] },
      { name: "TypeScript", where: ["thetripman", "bloom", "capstone-ai-finance"] },
      { name: "Tailwind CSS", where: ["thetripman", "bloom", "puffy"] },
      { name: "Offline-first PWA", where: ["bloom"] },
    ],
  },
  {
    id: "backend",
    title: "Backend & APIs",
    skills: [
      { name: "REST API routes", where: ["thetripman", "capstone-ai-finance"] },
      { name: "Stripe Checkout and webhooks", where: ["thetripman"] },
      { name: "Edge functions (Vercel)", where: ["capstone-ai-finance"] },
      { name: "Node.js, Express, Socket.io", where: ["formally-prototype"] },
      { name: "AI APIs (Gemini, Vision, ElevenLabs)", where: ["le-pathetique"] },
    ],
  },
  {
    id: "data",
    title: "Data",
    skills: [
      { name: "PostgreSQL", where: ["thetripman", "bloom", "capstone-ai-finance"] },
      { name: "Prisma", where: ["thetripman"] },
      { name: "Supabase (Auth, Realtime)", where: ["bloom"] },
      { name: "SQL schema design", where: ["thetripman", "coursework"] },
      { name: "MongoDB (Mongoose)", where: ["formally-prototype"] },
    ],
  },
  {
    id: "security",
    title: "Auth & Security",
    skills: [
      { name: "Token verification (JWT, JWKS)", where: ["capstone-ai-finance"] },
      { name: "Row Level Security", where: ["bloom", "capstone-ai-finance"] },
      { name: "Rate limiting", where: ["capstone-ai-finance", "thetripman"] },
      { name: "Auditing live systems", where: ["capstone-ai-finance", "puffy"] },
      { name: "Role-based access", where: ["formally-prototype"] },
    ],
  },
  {
    id: "testing",
    title: "Testing & Delivery",
    skills: [
      { name: "Jest, React Testing Library", where: ["thetripman"] },
      { name: "Accessibility tests (jest-axe)", where: ["thetripman"] },
      { name: "Vitest, pytest, GitHub Actions", where: ["capstone-ai-finance"] },
      { name: "Docker", where: ["capstone-ai-finance", "formally-prototype"] },
      { name: "Vercel, Google Cloud Run", where: ["thetripman", "capstone-ai-finance"] },
    ],
  },
  {
    id: "networking",
    title: "Networking & Systems",
    skills: [
      { name: "TCP/IP, subnetting, IPv6", where: ["coursework", "certificate"] },
      { name: "Network security", where: ["coursework", "certificate"] },
      { name: "Linux / UNIX", where: ["coursework"] },
      { name: "Cloud networking (AWS)", where: ["coursework"] },
    ],
  },
  {
    id: "languages",
    title: "Other languages",
    skills: [
      { name: "Python, FastAPI", where: ["capstone-ai-finance", "coursework"] },
      { name: "Java", where: ["coursework"] },
      { name: "C#, .NET", where: ["coursework"] },
      { name: "Swift (iOS)", where: ["coursework"] },
      { name: "Angular", where: ["coursework"] },
    ],
  },
];

/** Short keyword list for the sidebar, for a recruiter scanning for a match. */
export const topSkills = [
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "PostgreSQL",
  "Prisma",
  "Stripe",
  "Supabase",
  "Tailwind CSS",
  "Python",
  "Docker",
  "Networking",
];
