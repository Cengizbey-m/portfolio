import Link from "next/link";
import activity from "@/data/activity.json";
import { projects, PHONE_CHECKED_ON, type PatchNote, type PhoneCheck, type Requirements } from "@/data/projects";
import { formatDate } from "@/lib/dates";

/*
 * The parts of a Steam store page that a portfolio can fill honestly: patch
 * notes from git, two columns of requirements, a phone rating in the style of
 * Steam Deck compatibility, and "More like this".
 */

const KIND_LABEL: Record<NonNullable<PatchNote["kind"]>, string> = {
  major: "Major update",
  minor: "Update",
  event: "Event",
};

export function PatchNotesSection({ notes, allHref }: { notes: PatchNote[]; allHref?: string }) {
  if (notes.length === 0) return null;
  const sorted = [...notes].sort((a, b) => b.date.localeCompare(a.date));
  const first = sorted.slice(0, 6);
  const rest = sorted.slice(6);

  const row = (n: PatchNote) => (
    <li key={n.date + n.title} className="grid gap-x-4 gap-y-0.5 py-2 sm:grid-cols-[112px_1fr]">
      <span className="text-[13px] text-muted-foreground">{n.when ?? formatDate(n.date)}</span>
      <span className="text-[14px] leading-6 text-foreground">
        {n.kind && n.kind !== "minor" ? (
          <span
            className={`mr-2 rounded-[2px] px-1.5 py-px text-[11px] ${
              n.kind === "event" ? "bg-[#d4a73a]/20 text-[#e8c05a] light:bg-[hsl(var(--steam-gold))]/15 light:text-[hsl(var(--steam-gold))]" : "bg-[hsl(var(--steam-link))]/15 text-[hsl(var(--steam-link))]"
            }`}
          >
            {KIND_LABEL[n.kind]}
          </span>
        ) : null}
        {n.title}
      </span>
    </li>
  );

  return (
    <section aria-labelledby="patch-notes">
      <div className="flex items-baseline justify-between gap-3">
        <h2 id="patch-notes" className="steam-heading flex-1">
          Patch notes
        </h2>
      </div>
      <p className="mt-2 text-[13px] text-muted-foreground">From the git history, newest first.</p>
      <ul className="mt-1 divide-y divide-white/5 light:divide-border">{first.map(row)}</ul>
      {rest.length > 0 ? (
        <details className="group">
          <summary className="cursor-pointer list-none py-2 text-[13px] text-[hsl(var(--steam-link))] hover:text-white light:hover:text-foreground [&::-webkit-details-marker]:hidden">
            <span className="group-open:hidden">Show {rest.length} older</span>
            <span className="hidden group-open:inline">Show fewer</span>
          </summary>
          <ul className="divide-y divide-white/5 light:divide-border">{rest.map(row)}</ul>
        </details>
      ) : null}
      {allHref ? (
        <Link href={allHref} className="mt-1 inline-block text-[13px] text-[hsl(var(--steam-link))] hover:text-white light:hover:text-foreground">
          Every entry, with what changed and why
        </Link>
      ) : null}
    </section>
  );
}

export function SystemRequirements({ req }: { req: Requirements }) {
  const column = (label: string, rows: [string, string][]) => (
    <div>
      <p className="text-[12px] uppercase text-foreground">{label}</p>
      <ul className="mt-2 space-y-1.5 text-[13px] leading-5">
        {rows.map(([k, v]) => (
          <li key={k}>
            <span className="text-muted-foreground">{k}:</span> <span className="text-subtle-foreground light:text-foreground/80">{v}</span>
          </li>
        ))}
      </ul>
    </div>
  );
  return (
    <section aria-labelledby="sysreq">
      <h2 id="sysreq" className="steam-heading">
        System requirements
      </h2>
      <div className="mt-3 grid gap-5 sm:grid-cols-2">
        {column("To use it:", req.use)}
        {column("To run it yourself:", req.run)}
      </div>
    </section>
  );
}

const VERDICT: Record<PhoneCheck["verdict"], { color: string; glyph: "check" | "info" | "slash" | "question" }> = {
  Verified: { color: "#59bf40", glyph: "check" },
  Playable: { color: "#ffc82c", glyph: "info" },
  Unsupported: { color: "#8f98a0", glyph: "slash" },
  Unknown: { color: "#8f98a0", glyph: "question" },
};

function VerdictIcon({ verdict }: { verdict: PhoneCheck["verdict"] }) {
  const { color, glyph } = VERDICT[verdict];
  return (
    <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden className="shrink-0">
      <circle cx="10" cy="10" r="9" fill={color} />
      {glyph === "check" ? <path d="m5.5 10.2 3 3 6-6.4" fill="none" stroke="#1b2838" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /> : null}
      {glyph === "info" ? (
        <>
          <circle cx="10" cy="6" r="1.4" fill="#1b2838" />
          <rect x="8.8" y="8.6" width="2.4" height="6.4" rx="1" fill="#1b2838" />
        </>
      ) : null}
      {glyph === "slash" ? <path d="M5.5 14.5 14.5 5.5" stroke="#1b2838" strokeWidth="2.2" strokeLinecap="round" /> : null}
      {glyph === "question" ? (
        <text x="10" y="14.6" textAnchor="middle" fontSize="12.5" fontWeight="700" fontFamily="Arial, sans-serif" fill="#1b2838">
          ?
        </text>
      ) : null}
    </svg>
  );
}

export function PhoneCompat({ phone }: { phone: PhoneCheck }) {
  const checked = phone.verdict === "Verified" || phone.verdict === "Playable";
  return (
    <div className="panel p-4">
      <h2 className="steam-heading">Phone compatibility</h2>
      <p className="mt-3 flex items-center gap-2 text-[15px] text-white light:text-foreground">
        <VerdictIcon verdict={phone.verdict} />
        {phone.verdict}
      </p>
      <p className="mt-2 text-[13px] leading-5 text-subtle-foreground light:text-muted-foreground">{phone.note}</p>
      {checked ? (
        <p className="mt-2 text-[12px] text-muted-foreground">Checked {formatDate(PHONE_CHECKED_ON)}, 375 px wide.</p>
      ) : null}
    </div>
  );
}

type Stats = { commits: number; totalCommits: number; first: string; last: string };

export function ActivityBox({ slug }: { slug: string }) {
  const s = (activity.projects as Record<string, Stats>)[slug];
  if (!s) return null;
  const rows: [string, string][] = [
    ["My commits", s.totalCommits !== s.commits ? `${s.commits} of ${s.totalCommits}` : String(s.commits)],
    // "in this repo": the git log only covers this repository, so the label must
    // not read as the project's start date (TheTripMan's page says since Aug 2025;
    // its repo history starts in Oct 2025).
    ["First commit in this repo", formatDate(s.first)],
    ["Latest commit", formatDate(s.last)],
  ];
  return (
    <div className="panel p-4">
      <h2 className="steam-heading">From the git log</h2>
      <dl className="mt-3 space-y-1.5 text-[13px]">
        {rows.map(([k, v]) => (
          <div key={k} className="flex justify-between gap-3">
            <dt className="text-muted-foreground">{k}</dt>
            <dd className="text-foreground">{v}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-3 text-[12px] leading-5 text-muted-foreground">Counted {formatDate(activity.syncedAt)}, by author name, with npm run snapshot.</p>
    </div>
  );
}

export function AiDisclosure({ note }: { note: string }) {
  return (
    <section aria-labelledby="ai-disclosure">
      <h2 id="ai-disclosure" className="steam-heading">
        AI generated content disclosure
      </h2>
      <p className="mt-3 text-[13px] text-muted-foreground">The developer describes how this project used AI like this:</p>
      <p className="mt-1.5 border-l-2 border-[#3b6e8c] pl-3 text-[14px] leading-6 text-foreground">{note}</p>
    </section>
  );
}

export function MoreLikeThis({ slugs }: { slugs: string[] }) {
  const items = slugs.map((s) => projects.find((p) => p.slug === s)).filter((p): p is (typeof projects)[number] => Boolean(p));
  if (items.length === 0) return null;
  return (
    <section aria-labelledby="more-like-this">
      <h2 id="more-like-this" className="steam-heading">
        More like this
      </h2>
      <ul className="mt-3 grid gap-3 sm:grid-cols-3">
        {items.map((p) => (
          <li key={p.slug}>
            <Link href={p.links.caseStudy} className="group block rounded-[2px] bg-black/20 transition-colors hover:bg-[#2a475e]/60 light:bg-muted">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.coverImage} alt="" width={292} height={136} loading="lazy" className="aspect-[460/215] w-full object-cover object-top" />
              <span className="block px-2.5 pb-2.5 pt-2">
                <span className="block text-[14px] text-white group-hover:text-[hsl(var(--steam-link))] light:text-foreground">{p.name}</span>
                <span className="block text-[12px] leading-4 text-muted-foreground">{p.subtitle}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
