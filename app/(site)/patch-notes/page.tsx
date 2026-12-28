import Link from "next/link";
import { siteUpdates, type SiteUpdate } from "@/data/patchNotes";
import { formatDate } from "@/lib/dates";

export const metadata = {
  title: "Patch notes",
  description: "Every update to this portfolio since its first commit in December 2025, written from the git history.",
  alternates: { canonical: "/patch-notes" },
};

const REPO = "https://github.com/Cengizbey-m/portfolio";

const KIND_STYLE: Record<SiteUpdate["kind"], string> = {
  "Major update": "bg-[hsl(var(--steam-link))]/15 text-[hsl(var(--steam-link))]",
  "Small update": "bg-[#90ba3c]/15 text-[#a4d007] light:text-[hsl(var(--steam-green))]",
  Patch: "bg-white/10 text-foreground light:bg-muted",
};

export default function PatchNotesPage() {
  const majors = siteUpdates.filter((u) => u.kind === "Major update").length;
  const first = siteUpdates[siteUpdates.length - 1];

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <header>
        <nav aria-label="Breadcrumb" className="text-[12px] text-muted-foreground">
          <Link href="/" className="hover:text-white light:hover:text-foreground">
            Profile
          </Link>
          <span className="px-1.5">&gt;</span>
          <span>Patch notes</span>
        </nav>
        <h1 className="mt-1 text-[26px] font-normal leading-tight text-white light:text-foreground sm:text-[30px]">Patch notes</h1>
        <p className="mt-2 max-w-[62ch] text-[15px] leading-[1.6] text-subtle-foreground light:text-muted-foreground">
          Everything that changed on this site since the first commit on {formatDate(first.date)}, written from its git
          history: {siteUpdates.length} entries, {majors} of them major. Each one links the commits it came from.
        </p>
      </header>

      <ol className="space-y-3">
        {siteUpdates.map((u) => (
          <li key={u.date + u.title} id={u.version ?? undefined} className="panel p-4 sm:p-5">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <time dateTime={u.date} className="text-[13px] text-muted-foreground">
                {formatDate(u.date)}
              </time>
              <span className={`rounded-[2px] px-1.5 py-px text-[12px] ${KIND_STYLE[u.kind]}`}>{u.kind}</span>
              {u.version ? <span className="text-[13px] text-foreground">{u.version}</span> : null}
            </div>
            <h2 className="mt-1.5 text-[19px] leading-snug text-white light:text-foreground">{u.title}</h2>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-[15px] leading-[1.6] text-subtle-foreground marker:text-[hsl(var(--steam-link))] light:text-muted-foreground">
              {u.notes.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
            <p className="mt-3 text-[12px] text-muted-foreground">
              {u.commits.length > 0 ? (
                <>
                  {u.commits.length === 1 ? "Commit " : "Commits "}
                  {u.commits.map((c, i) => (
                    <span key={c}>
                      {i > 0 ? ", " : null}
                      <a href={`${REPO}/commit/${c}`} target="_blank" rel="noreferrer" className="font-mono text-[hsl(var(--steam-link))] hover:text-white light:hover:text-foreground">
                        {c}
                      </a>
                    </span>
                  ))}
                </>
              ) : (
                <>This release. The footer shows the commit that is live right now.</>
              )}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
