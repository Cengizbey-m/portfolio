import { Lock } from "lucide-react";
import { projectAchievements } from "@/data/projectAchievements";

/**
 * Laid out like a Steam game's achievements page: the progress bar on top,
 * then one row per achievement. Locked ones are real goals, shown greyed out
 * with their description, not hidden behind "keep playing".
 */
export function ProjectAchievements({ slug }: { slug: string }) {
  const list = projectAchievements[slug] ?? [];
  if (list.length === 0) return null;
  const unlocked = list.filter((a) => a.unlocked).length;
  const pct = Math.round((unlocked / list.length) * 100);

  return (
    <section aria-labelledby="achievements">
      <h2 id="achievements" className="steam-heading">
        Achievements
      </h2>
      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
        <p className="text-[13px] text-foreground">
          {unlocked} of {list.length} ({pct}%) achievements earned
        </p>
        <span className="relative h-[8px] w-40 overflow-hidden rounded-full bg-[#1a2633] light:bg-border" aria-hidden>
          <span className="absolute inset-y-0 left-0 rounded-full bg-[linear-gradient(90deg,#47bfff,#1a44c2)]" style={{ width: `${pct}%` }} />
        </span>
      </div>
      <ul className="mt-3 space-y-1.5">
        {list.map((a) => {
          const Icon = a.icon;
          return (
            <li
              key={a.id}
              className={`flex items-center gap-3 rounded-[2px] p-2 ${a.unlocked ? "bg-black/25 light:bg-muted" : "bg-black/10 light:bg-muted/50"}`}
            >
              <span
                className={`grid h-12 w-12 shrink-0 place-items-center rounded-[2px] ring-1 ring-black/40 ${
                  a.unlocked
                    ? "bg-[linear-gradient(135deg,#3d6c8d,#1b2838)] text-[#9fd8ff] light:bg-none light:bg-[hsl(var(--steam-link))]/15 light:text-[hsl(var(--steam-link))]"
                    : "bg-[#22262c] text-[#5f6b76] light:bg-border"
                }`}
              >
                {a.unlocked ? <Icon className="h-6 w-6" aria-hidden /> : <Lock className="h-5 w-5" aria-hidden />}
              </span>
              <span className="min-w-0 flex-1">
                <span className={`block text-[14px] ${a.unlocked ? "text-white light:text-foreground" : "text-muted-foreground"}`}>{a.title}</span>
                <span className="block text-[13px] leading-5 text-muted-foreground">{a.body}</span>
              </span>
              <span className={`hidden shrink-0 text-[12px] sm:block ${a.unlocked ? "text-[#90ba3c] light:text-[hsl(var(--steam-green))]" : "text-muted-foreground"}`}>
                {a.unlocked ? "Unlocked" : "Next up"}
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
