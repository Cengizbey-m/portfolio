import { projects, type ProjectFacts } from "@/data/projects";

export type { ProjectFacts };

/**
 * Store-page facts (role, type, status, year). They live on each project in
 * data/projects.ts now, so there is one place to change them.
 */
const FALLBACK: ProjectFacts = { role: "Solo", type: "Project", status: "Shipped", year: "" };

export function getProjectFacts(slug: string): ProjectFacts {
  return projects.find((p) => p.slug === slug)?.facts ?? FALLBACK;
}
