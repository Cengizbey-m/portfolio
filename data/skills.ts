/**
 * Skills, and where to check them: every one lists the boxes it was used in.
 *
 * Rule, same as the resume: nothing goes in here without a project or the transcript behind it. Only list a project
 * where *I* wrote that part. On Feather that means the gateway, the security work and CI, not the team's React frontend
 * or the forecasting services.
 */
export type Skill = { name: string; boxes: number[] };

export const skillGroups: { title: string; skills: Skill[] }[] = [
  {
    title: "Frontend",
    skills: [
      { name: "TypeScript", boxes: [1, 2, 4, 5, 6, 7, 8, 10] },
      { name: "React", boxes: [1, 4, 5, 6, 7, 8, 10] },
      { name: "Next.js", boxes: [1, 7, 8, 10] },
      { name: "Tailwind CSS", boxes: [1, 6, 7, 8, 10] },
      { name: "Accessibility", boxes: [1, 3, 4, 5, 6, 10] },
      { name: "Offline first, PWA", boxes: [6] },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js, Fastify, Express", boxes: [1, 4, 9] },
      { name: "C#, ASP.NET Core", boxes: [5] },
      { name: "Python, FastAPI", boxes: [2, 3] },
      { name: "REST APIs", boxes: [1, 2, 3, 4, 5, 9] },
      { name: "Stripe and webhooks", boxes: [1] },
      { name: "WebSocket, Socket.io", boxes: [4, 9] },
    ],
  },
  {
    title: "Data",
    skills: [
      { name: "PostgreSQL", boxes: [1, 2, 4, 6] },
      { name: "SQL Server, EF Core", boxes: [5] },
      { name: "Prisma", boxes: [1] },
      { name: "Supabase", boxes: [6, 9] },
      { name: "MongoDB", boxes: [9] },
    ],
  },
  {
    title: "AI",
    skills: [
      { name: "Agents with LangGraph", boxes: [3] },
      { name: "Embeddings and retrieval", boxes: [3] },
      { name: "MCP servers", boxes: [3] },
      { name: "Vision, speech and text APIs", boxes: [8] },
    ],
  },
  {
    title: "Security",
    skills: [
      { name: "JWT and JWKS", boxes: [2, 9] },
      { name: "Row level security", boxes: [2, 6] },
      { name: "Rate limiting", boxes: [1, 2, 3, 5] },
      { name: "Auditing live systems", boxes: [2, 7] },
    ],
  },
  {
    title: "Tests and delivery",
    skills: [
      { name: "Jest, Vitest, pytest, xUnit", boxes: [1, 2, 3, 4, 5, 6] },
      { name: "Playwright, axe", boxes: [3, 4, 5, 6, 10] },
      { name: "GitHub Actions", boxes: [1, 2, 3, 4, 5, 6, 9, 10] },
      { name: "Docker, Kubernetes", boxes: [2, 3, 4, 5, 9] },
      { name: "Vercel, Google Cloud Run", boxes: [1, 2, 3, 4, 5, 6, 7, 10] },
    ],
  },
];

/** On the transcript or on a certificate, and in none of the boxes yet. */
export const fromClass = ["Java", "Swift for iOS", "Angular", "AWS", "Linux", "TCP/IP and subnetting", "Network security", "Unity"];
