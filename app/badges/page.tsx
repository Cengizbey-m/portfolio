import Link from "next/link";
import { badges, totalXp } from "@/data/badges";
import { levelFromXp, xpForLevelUp } from "@/lib/level";
import { formatDate } from "@/lib/dates";
import { BadgeIcon } from "@/components/steam/BadgeIcon";
import { LevelRing } from "@/components/steam/LevelRing";

export const metadata = {
  title: "Badges",
  description: "The badges behind the profile level: what each one is for, when it was earned, and how the level is worked out.",
  alternates: { canonical: "/badges" },
};

export default function BadgesPage() {
  const { level, intoLevel, toNext } = levelFromXp(totalXp);
  const step = xpForLevelUp(level);
  const sorted = [...badges].sort((a, b) => b.xp - a.xp || b.earned.localeCompare(a.earned));

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <header>
        <nav aria-label="Breadcrumb" className="text-[12px] text-muted-foreground">
          <Link href="/" className="hover:text-white light:hover:text-foreground">
            Profile
          </Link>
          <span className="px-1.5">&gt;</span>
          <span>Badges</span>
        </nav>
        <h1 className="mt-1 text-[26px] font-normal leading-tight text-white light:text-foreground sm:text-[30px]">Badges</h1>
      </header>

      <section className="panel grid gap-5 p-4 sm:p-5 md:grid-cols-[220px_1fr]" aria-labelledby="level-heading">
        <div>
          <h2 id="level-heading" className="sr-only">
            Level
          </h2>
          <LevelRing level={level} size={44} />
          <p className="mt-3 text-[15px] text-white light:text-foreground">{totalXp.toLocaleString("en-CA")} XP</p>
          <div className="mt-2 h-[8px] w-full overflow-hidden rounded-full bg-[#1a2633] light:bg-border" aria-hidden>
            <div className="h-full rounded-full bg-[linear-gradient(90deg,#47bfff,#1a44c2)]" style={{ width: `${Math.round((intoLevel / step) * 100)}%` }} />
          </div>
          <p className="mt-1.5 text-[13px] text-muted-foreground">
            {toNext} XP to level {level + 1}
          </p>
        </div>
        <div className="space-y-2.5 text-[15px] leading-[1.6] text-subtle-foreground light:text-muted-foreground">
          <p>
            The level is not typed in. It is worked out from the badges below with the same rules Steam uses: every badge level is
            worth 100 XP, Years of Service is worth 50 XP a year, and the first ten profile levels cost 100 XP each, the next ten 200
            each, the ten after that 300 each.
          </p>
          <p>
            A badge&apos;s level is how much it took. A certificate is level 1. A hackathon or a green build is 2. A launch is 3. A
            diploma or a security find is 4. First place, or running production for someone, is 5.
          </p>
          <p className="text-[13px] text-muted-foreground">
            The math lives in <span className="font-mono">lib/level.ts</span> and the badges in{" "}
            <span className="font-mono">data/badges.ts</span>, in the{" "}
            <a href="https://github.com/Cengizbey-m/portfolio" target="_blank" rel="noreferrer" className="text-[hsl(var(--steam-link))] hover:text-white light:hover:text-foreground">
              public repo
            </a>
            . The emblems are icons by Lorc and Delapouite from game-icons.net (CC BY 3.0), recoloured and set into the badge
            shapes.
          </p>
        </div>
      </section>

      <ul className="space-y-2">
        {sorted.map((b) => {
          const body = (
            <>
              <BadgeIcon badge={b} size={64} title={false} />
              <span className="min-w-0 flex-1">
                <span className="block text-[16px] text-white light:text-foreground">{b.name}</span>
                <span className="block text-[14px] leading-[1.55] text-subtle-foreground light:text-muted-foreground">{b.description}</span>
              </span>
              <span className="shrink-0 text-right text-[13px] leading-5 text-muted-foreground">
                <span className="block text-foreground">{b.xp} XP</span>
                Level {b.level}
                <br />
                Earned {formatDate(b.earned)}
              </span>
            </>
          );
          const cls = "panel flex items-center gap-4 p-3 sm:p-4";
          return (
            <li key={b.id}>
              {b.href ? (
                <Link href={b.href} className={`${cls} transition-colors hover:bg-[#2a475e]/40`}>
                  {body}
                </Link>
              ) : (
                <div className={cls}>{body}</div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
