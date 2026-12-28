import type { Metadata } from "next";
import { siteUpdates } from "@/data/patchNotes";
import { formatDate } from "@/lib/dates";

export const metadata: Metadata = {
  title: "Patch notes",
  description: "Every version of this site since its first commit in December 2025, written from the git history.",
  alternates: { canonical: "/patch-notes" },
};

const REPO = "https://github.com/Cengizbey-m/portfolio";

export default function PatchNotesPage() {
  return (
    <div className="wrap section">
      <h1 className="display h1">Patch notes</h1>
      <p className="lead mt-6 text-soft">
        What changed on this site since {formatDate(siteUpdates.at(-1)!.date)}. The large print is a new version, the small
        print is a repair.
      </p>
      <ol className="mt-14 border-t border-line">
        {siteUpdates.map(({ date, kind, version, title, notes, commits }) => (
          <li key={date + title} className="grid gap-x-10 gap-y-3 border-b border-line py-8 md:grid-cols-[9rem_minmax(0,1fr)]">
            <p className="text-soft">
              <time dateTime={date}>{formatDate(date)}</time>
              {version ? <b className="display block text-[1.75rem] text-accent">{version}</b> : null}
            </p>
            <div>
              <h2 className={kind === "Major update" ? "display text-[clamp(1.625rem,3vw,2.5rem)]" : "display h3"}>{title}</h2>
              <ul className="mt-3 max-w-[68ch] list-disc space-y-1.5 pl-5 marker:text-accent">
                {notes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
              <p className="mt-3 flex flex-wrap gap-x-3 font-mono text-[0.875rem]">
                <span className="sr-only">Commits:</span>
                {commits.map((commit) => (
                  <a key={commit} href={`${REPO}/commit/${commit}`} target="_blank" rel="noreferrer" className="link">
                    {commit}
                  </a>
                ))}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
