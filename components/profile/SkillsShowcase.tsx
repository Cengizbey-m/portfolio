import Link from "next/link";
import { skillGroups, type Receipt } from "@/data/skills";
import { projects } from "@/data/projects";
import { getProjectFacts } from "@/lib/projectStats";

/** "TheTripMan (Booking and Payments Platform)" -> "TheTripMan" */
const PROJECT_NAMES: Record<string, string> = Object.fromEntries(
  projects.map((p) => [p.slug, p.title.split(" (")[0]])
);

function isLive(slug: string) {
  return getProjectFacts(slug).status.startsWith("Live");
}

function ReceiptChip({ receipt }: { receipt: Receipt }) {
  if (receipt === "coursework" || receipt === "certificate") {
    return (
      <Link
        href={receipt === "coursework" ? "/about#coursework" : "/about#certificates"}
        className="rounded-[2px] border border-border px-1.5 py-px text-[11px] leading-4 text-muted-foreground transition-colors hover:border-[hsl(var(--steam-link))]/50 hover:text-foreground"
      >
        {receipt === "coursework" ? "Coursework" : "Certificate"}
      </Link>
    );
  }

  const name = PROJECT_NAMES[receipt];
  if (!name) return null;

  return (
    <Link
      href={`/projects/${receipt}`}
      className="inline-flex items-center gap-1 rounded-[2px] bg-[rgba(103,193,245,0.12)] px-1.5 py-px text-[11px] leading-4 text-[#67c1f5] transition-colors hover:bg-[rgba(103,193,245,0.28)] hover:text-white light:text-[hsl(var(--steam-link))] light:hover:text-foreground"
    >
      {isLive(receipt) ? (
        <span className="h-1.5 w-1.5 rounded-full bg-[hsl(var(--steam-green))]" aria-label="live" />
      ) : null}
      {name}
    </Link>
  );
}

/**
 * Skills with receipts. No dots out of five: every skill points at the
 * project where I used it, or says plainly that it was coursework.
 */
export function SkillsShowcase() {
  return (
    <section id="skills" className="panel overflow-hidden rise-in scroll-mt-20">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-border px-4 py-3">
        <p className="text-sm font-semibold tracking-[0.08em] uppercase text-foreground">Skills</p>
        <p className="text-[11px] text-muted-foreground sm:ml-auto">
          Each one links to where I used it.
          <span className="ml-2 inline-flex items-center gap-1 whitespace-nowrap">
            <span className="h-1.5 w-1.5 rounded-full bg-[hsl(var(--steam-green))]" /> live product
          </span>
        </p>
      </div>

      <div className="grid gap-3 p-4 sm:grid-cols-2">
        {skillGroups.map((group) => (
          <div key={group.id} className="inset p-3.5">
            <p className="text-sm font-semibold text-foreground">{group.title}</p>
            <ul className="mt-2.5 space-y-2">
              {group.skills.map((s) => (
                <li key={s.name} className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                  <span className="text-[13px] text-foreground/90">{s.name}</span>
                  <span className="flex flex-wrap justify-end gap-1">
                    {s.where.map((r) => (
                      <ReceiptChip key={r} receipt={r} />
                    ))}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
