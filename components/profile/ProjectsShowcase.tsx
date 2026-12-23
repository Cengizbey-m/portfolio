import Link from "next/link";
import { projects } from "@/data/projects";
import { profile } from "@/data/profile";

/**
 * Every other project as a scannable capsule: what it is, my role, its status
 * and the stack, plus a marker when the code is public.
 */
export function ProjectsShowcase() {
  const rest = projects.filter((p) => p.slug !== profile.featuredProjectSlug);

  return (
    <section className="panel" aria-labelledby="projects-heading">
      <div className="flex items-baseline justify-between gap-3 px-4 pb-2 pt-4">
        <h2 id="projects-heading" className="profile-heading">
          Projects
        </h2>
        <Link href="/library" className="text-[13px] text-muted-foreground hover:text-white light:hover:text-foreground">
          Open the library
        </Link>
      </div>

      <ul className="grid grid-cols-1 gap-2 px-2 pb-2 sm:grid-cols-2">
        {rest.map((p) => (
          <li key={p.slug}>
            <Link
              href={p.links.caseStudy}
              className="group flex h-full gap-3 rounded-[2px] bg-black/20 p-2.5 transition-colors hover:bg-[#2a475e]/60 light:bg-muted light:hover:bg-[hsl(var(--steam-link))]/10"
            >
              <span className="relative block h-[69px] w-[120px] shrink-0 overflow-hidden bg-black/40">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.coverImage} alt="" width={120} height={69} loading="lazy" className="h-full w-full object-cover object-top" />
              </span>
              <span className="min-w-0">
                <span className="flex items-baseline gap-2">
                  <span className="truncate text-[15px] text-white group-hover:text-[hsl(var(--steam-link))] light:text-foreground">{p.name}</span>
                  {p.links.github ? (
                    <span className="shrink-0 rounded-[2px] bg-[hsl(var(--steam-link))]/15 px-1 text-[12px] leading-4 text-[hsl(var(--steam-link))] light:bg-transparent light:ring-1 light:ring-inset light:ring-[hsl(var(--steam-link))]/40">code</span>
                  ) : null}
                </span>
                <span className="block text-[13px] leading-[18px] text-subtle-foreground light:text-muted-foreground">{p.subtitle}</span>
                <span className="mt-1 block text-[13px] leading-[18px] text-muted-foreground">
                  {p.facts.role} · <span className={statusTone(p.facts.status)}>{p.facts.status}</span>
                </span>
                <span className="mt-0.5 line-clamp-2 text-[13px] leading-[18px] text-muted-foreground">{shortStack(p.stack)}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** "Next.js 16 (App Router), React 19" -> "Next.js 16". First three, short. */
function shortStack(stack: string[]) {
  return stack
    .slice(0, 3)
    .map((s) => s.replace(/^(Prototype|Rebuild): /, "").split(" (")[0].split(", ")[0].split(" + ")[0])
    .join(", ");
}

function statusTone(status: string) {
  if (status.startsWith("Live") || status.startsWith("Public") || status.startsWith("#1")) {
    return "text-[#90ba3c] light:text-[hsl(var(--steam-green))]";
  }
  return "";
}
