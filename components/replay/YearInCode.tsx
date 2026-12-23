import Link from "next/link";
import activity from "@/data/activity.json";
import { projects } from "@/data/projects";
import { siteUpdates } from "@/data/patchNotes";
import { formatDate, monthLong, monthName } from "@/lib/dates";
import { badges } from "@/data/badges";
import { UnlockOnMount } from "@/components/replay/UnlockOnMount";

/*
 * Steam Replay, with commits standing in for playtime. Everything here is read
 * from data/activity.json (npm run snapshot). Nothing counts up, nothing fades
 * in: the numbers are small and honest, and they look it.
 *
 * Chart colour: one series, so one colour. #47a3df on the dark panel and
 * #1277c4 on white both pass the dataviz validator (lightness band, contrast).
 */

const year = activity.year;
const months = year.months;
const perProject = year.perProject as Record<string, number>;

const SERIES = "bg-[#47a3df] light:bg-[#1277c4]";
const GRID = "bg-white/10 light:bg-black/10";

const BUSIEST_NOTE =
  "Cited and LANdlord went public that day, and the older repos got security patches, a CI workflow and new READMEs.";

function niceTop(max: number) {
  return Math.max(10, Math.ceil(max / 10) * 10);
}

export function YearInCode() {
  const total = year.commits;
  const peak = months.reduce((a, b) => (b.commits > a.commits ? b : a));
  const top = niceTop(peak.commits);
  const ticks = Array.from({ length: top / 10 + 1 }, (_, i) => i * 10);

  const rows = projects
    .map((p) => ({ slug: p.slug, name: p.name, href: p.links.caseStudy, commits: perProject[p.slug] ?? 0 }))
    .filter((r) => r.commits > 0)
    .sort((a, b) => b.commits - a.commits);
  const rowMax = rows[0]?.commits ?? 1;

  // The year's story: launches, major updates and events from the project
  // patch notes, plus this site's major updates, in date order.
  const milestones = [
    ...projects.flatMap((p) =>
      p.patchNotes
        .filter((n) => n.date.startsWith(String(year.year)) && (n.kind === "major" || n.kind === "event"))
        .map((n) => ({ date: n.date, when: n.when, project: p.name, href: p.links.caseStudy, title: n.title }))
    ),
    ...siteUpdates
      .filter((u) => u.date.startsWith(String(year.year)) && u.kind === "Major update")
      .map((u) => ({ date: u.date, when: undefined, project: "This site", href: "/patch-notes", title: u.version ? `${u.version}: ${u.title}` : u.title })),
    // Graduating has no commit, so it comes from the badge.
    ...badges
      .filter((b) => b.id === "graduate" && b.earned.startsWith(String(year.year)))
      .map((b) => ({ date: b.earned, when: formatDate(b.earned), project: "Sheridan", href: "/about", title: `Graduated: ${b.description.replace(/\.$/, "")}` })),
  ].sort((a, b) => a.date.localeCompare(b.date));

  const summary: [string, string][] = [
    ["Commits", total.toLocaleString("en-CA")],
    ["Days with a commit", String(year.activeDays)],
    ["Longest streak", `${year.longestStreak} days`],
    ["Projects with commits", String(rows.length)],
  ];

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <UnlockOnMount id="watched-replay" />

      <header className="panel p-5 sm:p-6">
        <nav aria-label="Breadcrumb" className="text-[12px] text-muted-foreground">
          <Link href="/" className="hover:text-white light:hover:text-foreground">
            Profile
          </Link>
          <span className="px-1.5">&gt;</span>
          <span>Year in Code</span>
        </nav>
        <h1 className="mt-1 text-[28px] font-normal leading-tight text-white light:text-foreground sm:text-[34px]">
          Year in Code {year.year}
        </h1>
        <p className="mt-2 max-w-[62ch] text-[15px] leading-[1.6] text-subtle-foreground light:text-muted-foreground">
          Steam Replay, except the playtime is commits. Every number on this page comes from the git history of my projects,
          counted on {formatDate(activity.syncedAt)}. Only my own commits count, so Feather shows my share of a team repo.
        </p>
        <dl className="mt-5 grid grid-cols-2 gap-y-4 border-t border-white/5 pt-4 sm:grid-cols-4 light:border-border">
          {summary.map(([k, v]) => (
            <div key={k} className="pr-3">
              <dt className="text-[13px] text-muted-foreground">{k}</dt>
              <dd className="mt-0.5 text-[26px] font-light leading-tight text-white light:text-foreground">{v}</dd>
            </div>
          ))}
        </dl>
      </header>

      {/* Commits per month: one series, columns, value on the peak only */}
      <section className="panel p-5 sm:p-6" aria-labelledby="by-month">
        <h2 id="by-month" className="profile-heading">
          Month by month
        </h2>
        <p className="mt-1 text-[14px] text-muted-foreground">
          Busiest month: {monthLong(Number(peak.month.slice(5)) - 1)}, with {peak.commits} commits. Hover or tab through the bars
          for each month.
        </p>

        <div className="mt-6 grid grid-cols-[28px_1fr] gap-x-2">
          <div className="relative h-[180px]" aria-hidden>
            {ticks.map((t) => (
              <span
                key={t}
                className="absolute right-0 translate-y-1/2 text-[11px] tabular-nums text-muted-foreground"
                style={{ bottom: `${(t / top) * 100}%` }}
              >
                {t}
              </span>
            ))}
          </div>
          <div className="relative h-[180px]">
            {ticks.map((t) => (
              <span key={t} aria-hidden className={`absolute inset-x-0 h-px ${GRID}`} style={{ bottom: `${(t / top) * 100}%` }} />
            ))}
            <ol className="absolute inset-0 grid grid-cols-12" aria-label={`Commits per month in ${year.year}`}>
              {months.map((m) => {
                const name = monthName(Number(m.month.slice(5)) - 1);
                const h = (m.commits / top) * 100;
                const isPeak = m.month === peak.month;
                return (
                  <li key={m.month} className="relative h-full">
                    <span
                      tabIndex={0}
                      aria-label={`${name} ${year.year}: ${m.commits} commits`}
                      className="group absolute inset-0 flex items-end justify-center rounded-[2px] outline-none focus-visible:ring-2 focus-visible:ring-[#66c0f4]"
                    >
                      <span
                        className={`relative block w-[min(24px,62%)] rounded-t-[4px] ${SERIES} transition-[filter] group-hover:brightness-125 group-focus-visible:brightness-125`}
                        style={{ height: `${h}%` }}
                      >
                        {isPeak ? (
                          <span className="absolute -top-5 left-1/2 -translate-x-1/2 text-[12px] text-foreground" aria-hidden>
                            {m.commits}
                          </span>
                        ) : null}
                      </span>
                      <span
                        role="tooltip"
                        className="pointer-events-none absolute left-1/2 z-10 hidden -translate-x-1/2 whitespace-nowrap rounded-[3px] bg-[#0e141b] px-2 py-1 text-[12px] shadow-lg ring-1 ring-white/10 group-hover:block group-focus-visible:block light:bg-white light:ring-border"
                        style={{ bottom: `calc(${h}% + 8px)` }}
                      >
                        <strong className="font-semibold text-white light:text-foreground">{m.commits} commits</strong>
                        <span className="ml-1.5 text-muted-foreground">{name}</span>
                      </span>
                    </span>
                  </li>
                );
              })}
            </ol>
          </div>
          <span aria-hidden />
          <div className="mt-2 grid grid-cols-12 text-center text-[11px] text-muted-foreground" aria-hidden>
            {months.map((m) => (
              <span key={m.month}>{monthName(Number(m.month.slice(5)) - 1).slice(0, 1)}</span>
            ))}
          </div>
        </div>

        <details className="mt-4 text-[13px]">
          <summary className="cursor-pointer text-[hsl(var(--steam-link))] hover:text-white light:hover:text-foreground">Show the numbers as a table</summary>
          <table className="mt-2 w-full max-w-sm border-collapse text-left">
            <thead>
              <tr className="border-b border-white/10 text-muted-foreground light:border-border">
                <th className="py-1 font-normal">Month</th>
                <th className="py-1 text-right font-normal">Commits</th>
              </tr>
            </thead>
            <tbody className="tabular-nums text-foreground">
              {months.map((m) => (
                <tr key={m.month} className="border-b border-white/5 light:border-border/60">
                  <td className="py-1">{monthName(Number(m.month.slice(5)) - 1)}</td>
                  <td className="py-1 text-right">{m.commits}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </details>

        <p className="mt-4 text-[14px] leading-[1.6] text-subtle-foreground light:text-muted-foreground">
          Busiest day: {formatDate(year.busiestDay.date)}, {year.busiestDay.commits} commits. {BUSIEST_NOTE}
        </p>
      </section>

      {/* Where the commits went: horizontal bars, one series, count at the tip */}
      <section className="panel p-5 sm:p-6" aria-labelledby="by-project">
        <h2 id="by-project" className="profile-heading">
          Where the commits went
        </h2>
        <p className="mt-1 text-[14px] text-muted-foreground">The share of the year each project took, the way Steam Replay shows playtime.</p>
        <ul className="mt-4 space-y-2" aria-label={`Commits per project in ${year.year}`}>
          {rows.map((r) => {
            const pct = Math.round((r.commits / total) * 100);
            return (
              <li key={r.slug} className="grid grid-cols-[104px_1fr] items-center gap-3 sm:grid-cols-[132px_1fr]">
                <Link href={r.href} className="truncate text-[14px] text-foreground hover:text-[hsl(var(--steam-link))]">
                  {r.name}
                </Link>
                <span
                  tabIndex={0}
                  aria-label={`${r.name}: ${r.commits} commits, ${pct}% of the year`}
                  className="group relative flex items-center gap-2 rounded-[2px] py-1 outline-none focus-visible:ring-2 focus-visible:ring-[#66c0f4]"
                >
                  <span
                    className={`block h-4 rounded-r-[4px] ${SERIES} transition-[filter] group-hover:brightness-125 group-focus-visible:brightness-125`}
                    style={{ width: `${Math.max(2, (r.commits / rowMax) * 78)}%` }}
                  />
                  <span className="text-[13px] tabular-nums text-foreground">{r.commits}</span>
                  <span
                    role="tooltip"
                    className="pointer-events-none absolute -top-8 left-0 z-10 hidden whitespace-nowrap rounded-[3px] bg-[#0e141b] px-2 py-1 text-[12px] shadow-lg ring-1 ring-white/10 group-hover:block group-focus-visible:block light:bg-white light:ring-border"
                  >
                    <strong className="font-semibold text-white light:text-foreground">{pct}% of the year</strong>
                    <span className="ml-1.5 text-muted-foreground">{r.name}</span>
                  </span>
                </span>
              </li>
            );
          })}
        </ul>
        <details className="mt-4 text-[13px]">
          <summary className="cursor-pointer text-[hsl(var(--steam-link))] hover:text-white light:hover:text-foreground">Show the numbers as a table</summary>
          <table className="mt-2 w-full max-w-sm border-collapse text-left">
            <thead>
              <tr className="border-b border-white/10 text-muted-foreground light:border-border">
                <th className="py-1 font-normal">Project</th>
                <th className="py-1 text-right font-normal">Commits</th>
                <th className="py-1 text-right font-normal">Share</th>
              </tr>
            </thead>
            <tbody className="tabular-nums text-foreground">
              {rows.map((r) => (
                <tr key={r.slug} className="border-b border-white/5 light:border-border/60">
                  <td className="py-1">{r.name}</td>
                  <td className="py-1 text-right">{r.commits}</td>
                  <td className="py-1 text-right">{Math.round((r.commits / total) * 100)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </details>
      </section>

      <section className="panel p-5 sm:p-6" aria-labelledby="milestones">
        <h2 id="milestones" className="profile-heading">
          The year in milestones
        </h2>
        <ol className="mt-3 divide-y divide-white/5 light:divide-border">
          {milestones.map((m) => (
            <li key={m.date + m.title} className="grid gap-x-4 gap-y-0.5 py-2 sm:grid-cols-[112px_1fr]">
              <span className="text-[13px] text-muted-foreground">{m.when ?? formatDate(m.date)}</span>
              <span className="text-[14px] leading-6 text-foreground">
                <Link href={m.href} className="text-[hsl(var(--steam-link))] hover:text-white light:hover:text-foreground">
                  {m.project}
                </Link>
                <span className="text-muted-foreground">: </span>
                {m.title}
              </span>
            </li>
          ))}
        </ol>
      </section>

      <section className="panel p-5 sm:p-6" aria-labelledby="fine-print">
        <h2 id="fine-print" className="profile-heading">
          What the numbers leave out
        </h2>
        <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[14px] leading-[1.6] text-subtle-foreground marker:text-[hsl(var(--steam-link))] light:text-muted-foreground">
          <li>A commit can be one line or a thousand. This counts how often I shipped, not how much.</li>
          <li>Commits are matched by author name. Work that went in under someone else&apos;s name is not here.</li>
          <li>Private repos count too. Their code stays private; only the dates and counts leave the machine.</li>
        </ul>
        <div className="mt-5 flex flex-wrap gap-2">
          <Link href="/resume" className="steam-btn-green h-10 px-5 text-[15px]">
            Resume
          </Link>
          <Link href="/contact" className="steam-btn-soft h-10 px-4 text-[15px]">
            Contact
          </Link>
          <Link href="/patch-notes" className="steam-btn-soft h-10 px-4 text-[15px]">
            This site&apos;s patch notes
          </Link>
        </div>
      </section>
    </div>
  );
}
