import type { Metadata } from "next";
import Link from "next/link";
import { Receipt } from "@/components/replay/Receipt";
import activity from "@/data/activity.json";
import { projects } from "@/data/projects";
import { formatDate } from "@/lib/dates";

const { year } = activity.year;

export const metadata: Metadata = {
  title: `Year in code ${year}`,
  description: `${year} in commits: which project they went to, month by month, and what came out of them. Counted by git.`,
  alternates: { canonical: "/replay" },
};

export default function ReplayPage() {
  const events = projects
    .flatMap((p) => p.history.map((event) => ({ ...event, box: p })))
    .filter((event) => event.date.startsWith(String(year)))
    .sort((a, b) => a.date.localeCompare(b.date) || a.box.no - b.box.no);
  return (
    <div className="wrap section grid gap-x-20 gap-y-14 lg:grid-cols-[minmax(0,1fr)_23rem]">
      <div>
        <h1 className="display h1">{year} in code</h1>
        <p className="lead mt-6">
          One year of work, rung up by git. It counts how often I committed and not how much: a commit can be one line or a
          thousand.
        </p>
        <p className="mt-4 max-w-[62ch] text-soft">
          Only my own commits are on the receipt, so Feather shows my share of a team&apos;s work. Private repositories are
          counted too. Their code stays private, only dates and numbers leave my computer.
        </p>
        <h2 className="display h3 mt-14">What came out of it</h2>
        <ol className="mt-4 border-t border-line">
          {events.map(({ date, when, title, box }) => (
            <li key={date + title} className="grid grid-cols-[28px_minmax(0,1fr)] gap-x-4 border-b border-line py-3 sm:grid-cols-[28px_7.5rem_minmax(0,1fr)]">
              <Link href={`/projects/${box.slug}`} title={box.name} className="stamp" style={{ background: box.colours.ground, color: box.colours.type }}>
                {box.no}
                <span className="sr-only"> {box.name}</span>
              </Link>
              <span className="text-soft max-sm:col-start-2">{when ?? formatDate(date).replace(` ${year}`, "")}</span>
              <span className="max-sm:col-start-2">
                <b>{box.name}:</b> {title}
              </span>
            </li>
          ))}
        </ol>
      </div>
      <div>
        <div className="lg:sticky lg:top-24">
          <Receipt />
        </div>
      </div>
    </div>
  );
}
