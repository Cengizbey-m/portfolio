import Link from "next/link";
import { profile } from "@/data/profile";
import { badges } from "@/data/badges";
import { projects } from "@/data/projects";
import { siteUpdates } from "@/data/patchNotes";
import { BadgeIcon } from "@/components/steam/BadgeIcon";

const publicRepos = projects.filter((p) => p.links.github).length;
const screenshots = projects.reduce((n, p) => n + (p.gallery?.length ?? 0), 0);

/** The facts a recruiter screens for, in the order they screen for them. */
export function HireFacts() {
  const rows: [string, string][] = [
    ["Looking for", "Full-time developer role"],
    ["Work status", "Canadian PR, no sponsorship"],
    ["Based in", "GTA, or remote"],
    ["Graduated", `${profile.education.school}, ${profile.education.grad}`],
    ["Replies", "Within a day"],
  ];
  return (
    <div className="panel p-4">
      <p className="text-[19px] font-light text-[#90ba3c] light:text-[hsl(var(--steam-green))]">Currently In-Game</p>
      <p className="text-[14px] text-[#90ba3c] light:text-[hsl(var(--steam-green))]">Looking for my next team</p>
      <dl className="mt-3 space-y-2 text-[14px]">
        {rows.map(([k, v]) => (
          <div key={k} className="grid grid-cols-[96px_1fr] gap-2">
            <dt className="text-[#8f98a0]">{k}</dt>
            <dd className="text-[#c6d4df] light:text-foreground">{v}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-4 flex gap-2">
        <a href={profile.links.resumePdf} target="_blank" rel="noreferrer" className="steam-btn-soft h-9 flex-1 text-[14px]">
          Resume PDF
        </a>
        <a href={`mailto:${profile.links.email}`} className="steam-btn-soft h-9 flex-1 text-[14px]">
          Email
        </a>
      </div>
    </div>
  );
}

/** Steam's right column: badge strip and the counted links under it. */
export function ProfileSidebar() {
  const shown = badges.slice(0, 8);
  const counts: { label: string; count: number | string; href: string; external?: boolean }[] = [
    { label: "Projects", count: projects.length, href: "/library" },
    { label: "Public repos", count: publicRepos, href: profile.links.github, external: true },
    { label: "Screenshots", count: screenshots, href: "/library" },
    { label: "Patch notes", count: siteUpdates.length, href: "/patch-notes" },
    { label: "Arcade", count: 6, href: "/library/arcade" },
    { label: "Year in Code", count: "2026", href: "/replay" },
  ];

  return (
    <div className="space-y-4">
      <HireFacts />

      <div className="panel p-4">
        <Link href="/badges" className="group flex items-baseline gap-2">
          <span className="profile-heading text-[18px] group-hover:text-[#66c0f4]">Badges</span>
          <span className="text-[18px] font-light text-[#8f98a0]">{badges.length}</span>
        </Link>
        <ul className="mt-3 grid grid-cols-4 gap-2">
          {shown.map((b) => (
            <li key={b.id}>
              <Link href="/badges" title={`${b.name}: ${b.description}`} className="block transition-transform hover:-translate-y-0.5">
                <BadgeIcon badge={b} size={52} />
              </Link>
            </li>
          ))}
        </ul>

        <ul className="mt-4 space-y-0.5 border-t border-white/5 pt-3 light:border-border">
          {counts.map((c) => {
            const inner = (
              <>
                <span>{c.label}</span>
                <span className="text-[#8f98a0] group-hover:text-[#c6d4df]">{c.count}</span>
              </>
            );
            const cls =
              "group flex items-baseline justify-between rounded-[2px] px-1.5 py-1 text-[15px] text-[#c6d4df] hover:bg-white/5 hover:text-white light:text-foreground light:hover:bg-muted";
            return (
              <li key={c.label}>
                {c.external ? (
                  <a href={c.href} target="_blank" rel="noreferrer" className={cls}>
                    {inner}
                  </a>
                ) : (
                  <Link href={c.href} className={cls}>
                    {inner}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
