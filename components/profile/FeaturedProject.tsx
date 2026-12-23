import Link from "next/link";
import activity from "@/data/activity.json";
import { projects } from "@/data/projects";
import { profile } from "@/data/profile";
import { achievementProgress } from "@/data/projectAchievements";

/** Steam's "Favorite Game" showcase, holding the one project to see first. */
export function FeaturedProject() {
  const p = projects.find((x) => x.slug === profile.featuredProjectSlug) ?? projects[0];
  const commits = (activity.projects as Record<string, { commits: number }>)[p.slug]?.commits;
  const prog = achievementProgress(p.slug);
  const host = p.links.liveDemo ? new URL(p.links.liveDemo).hostname.replace(/^www\./, "") : null;

  return (
    <section className="panel" aria-labelledby="featured-project">
      <div className="flex items-baseline justify-between gap-3 px-4 pb-2 pt-4">
        <h2 id="featured-project" className="profile-heading">
          Featured Project
        </h2>
        <Link href="/library" className="text-[13px] text-muted-foreground hover:text-white light:hover:text-foreground">
          All {projects.length} projects
        </Link>
      </div>

      <div className="grid gap-4 px-4 pb-4 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <Link href={p.links.caseStudy} className="group relative block self-start overflow-hidden bg-black/30">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={p.coverImage}
            alt={`${p.name} home page`}
            width={640}
            height={400}
            className="aspect-[16/10] w-full object-cover object-top transition-[filter] duration-200 group-hover:brightness-110"
          />
        </Link>

        <div className="flex min-w-0 flex-col">
          <h3 className="text-[22px] leading-tight text-white light:text-foreground">{p.name}</h3>
          <p className="text-[14px] text-muted-foreground">{p.subtitle}</p>
          {p.highlight ? <p className="mt-2 text-[14px] text-[#90ba3c] light:text-[hsl(var(--steam-green))]">{p.highlight}</p> : null}
          <p className="mt-2 text-[15px] leading-[1.6] text-foreground light:text-foreground/80">{p.short}</p>

          <p className="mt-3 text-[13px] text-muted-foreground">
            {commits ? `${commits} commits on record` : null}
            {commits ? <span className="px-1.5">·</span> : null}
            {prog.unlocked} of {prog.total} achievements
            <span className="px-1.5">·</span>
            {p.facts.year.replace(/^Since /, "since ")}
          </p>

          <div className="mt-auto flex flex-wrap gap-2 pt-4">
            <Link href={p.links.caseStudy} className="steam-btn-blue h-9 px-4 text-[14px]">
              Read the case study
            </Link>
            {p.links.liveDemo ? (
              <a href={p.links.liveDemo} target="_blank" rel="noreferrer" className="steam-btn-soft h-9 px-4 text-[14px]">
                Visit {host}
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
