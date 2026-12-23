import Link from "next/link";
import activity from "@/data/activity.json";
import { projects } from "@/data/projects";
import { projectAchievements, achievementProgress } from "@/data/projectAchievements";
import { formatDate, steamDate } from "@/lib/dates";

type Stats = { commits: number; totalCommits: number; first: string; last: string };
const stats = activity.projects as Record<string, Stats>;

/**
 * Steam's "Recent Activity", fed by git: the projects with the latest
 * commits, how many commits are mine, and achievement progress from the
 * project page. Numbers come from `npm run snapshot`, dated below.
 */
export function RecentActivity() {
  // Latest commit first; on the same day, the order the library uses.
  const recent = projects
    .filter((p) => stats[p.slug])
    .map((p, i) => ({ p, i }))
    .sort((a, b) => stats[b.p.slug].last.localeCompare(stats[a.p.slug].last) || a.i - b.i)
    .map(({ p }) => p)
    .slice(0, 3);

  const twoWeeks = Object.values(stats).filter((s) => daysBetween(s.last, activity.syncedAt) <= 14).length;

  return (
    <section className="panel" aria-labelledby="recent-activity">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-4 pb-2 pt-4">
        <h2 id="recent-activity" className="profile-heading">
          Recent Activity
        </h2>
        <p className="text-[13px] text-muted-foreground">
          {twoWeeks} projects with commits in the past 2 weeks
        </p>
      </div>

      <ul>
        {recent.map((p) => {
          const s = stats[p.slug];
          const prog = achievementProgress(p.slug);
          const icons = (projectAchievements[p.slug] ?? []).filter((a) => a.unlocked).slice(0, 5);
          const shared = s.totalCommits !== s.commits;
          return (
            <li key={p.slug} className="mx-2 mb-2 rounded-[2px] bg-black/20 light:bg-muted">
              <div className="flex gap-3 p-3">
                <Link href={p.links.caseStudy} aria-hidden="true" tabIndex={-1} className="relative hidden h-[69px] w-[184px] shrink-0 overflow-hidden bg-black/40 sm:block">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.coverImage} alt="" width={184} height={69} loading="lazy" className="h-full w-full object-cover object-top" />
                </Link>
                <div className="flex min-w-0 flex-1 flex-wrap items-start justify-between gap-x-4 gap-y-1">
                  <div className="min-w-0">
                    <Link href={p.links.caseStudy} className="text-[17px] text-white hover:text-[hsl(var(--steam-link))] light:text-foreground">
                      {p.name}
                    </Link>
                    <p className="text-[13px] text-muted-foreground">{p.subtitle}</p>
                  </div>
                  <p className="text-right text-[13px] leading-5 text-muted-foreground">
                    {shared ? `${s.commits} of ${s.totalCommits}` : s.commits} commits on record
                    <br />
                    last commit on {steamDate(s.last, activity.syncedAt)}
                  </p>
                </div>
              </div>
              {prog.total > 0 ? (
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-black/30 px-3 py-2.5 light:border-border">
                  <span className="text-[13px] text-muted-foreground">Achievement Progress</span>
                  <span className="text-[13px] text-white light:text-foreground">
                    {prog.unlocked} of {prog.total}
                  </span>
                  <span className="relative h-[6px] w-28 overflow-hidden rounded-full bg-[#1a2633] light:bg-border" aria-hidden>
                    <span
                      className="absolute inset-y-0 left-0 rounded-full bg-[linear-gradient(90deg,#47bfff,#1a44c2)]"
                      style={{ width: `${Math.round((prog.unlocked / prog.total) * 100)}%` }}
                    />
                  </span>
                  <span className="ml-auto flex gap-1">
                    {icons.map((a) => {
                      const Icon = a.icon;
                      return (
                        <span
                          key={a.id}
                          title={`${a.title}: ${a.body}`}
                          className="grid h-8 w-8 place-items-center rounded-[2px] bg-[linear-gradient(135deg,#2a475e,#1b2838)] text-[hsl(var(--steam-link))] ring-1 ring-black/40 light:bg-none light:bg-card light:ring-border"
                        >
                          <Icon className="h-4 w-4" aria-hidden />
                          <span className="sr-only">{a.title}</span>
                        </span>
                      );
                    })}
                  </span>
                </div>
              ) : null}
            </li>
          );
        })}
      </ul>

      <p className="px-4 pb-3 pt-1 text-[12px] text-muted-foreground">
        From git, synced {formatDate(activity.syncedAt)}. Commits on record count my own commits only.{" "}
        <Link href="/replay" className="text-muted-foreground underline-offset-2 hover:text-white light:hover:text-foreground hover:underline">
          The whole year
        </Link>
      </p>
    </section>
  );
}

function daysBetween(a: string, b: string) {
  return Math.round((Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`)) / 86_400_000);
}
