import Link from "next/link";
import { profile } from "@/data/profile";
import { formatDate } from "@/lib/dates";

const links: { href: string; label: string }[] = [
  { href: "/", label: "Profile" },
  { href: "/library", label: "Library" },
  { href: "/library/arcade", label: "Arcade" },
  { href: "/store", label: "Hire me" },
  { href: "/resume", label: "Resume" },
  { href: "/contact", label: "Contact" },
  { href: "/badges", label: "Badges" },
  { href: "/patch-notes", label: "Patch notes" },
  { href: "/replay", label: "Year in Code" },
];

const REPO = "https://github.com/Cengizbey-m/portfolio";

function buildLine() {
  const sha = process.env.BUILD_SHA ?? "";
  const iso = process.env.BUILD_DATE ?? "";
  const day = iso ? new Date(iso).toLocaleDateString("en-CA", { timeZone: "America/Toronto" }) : "";
  return { sha: sha.slice(0, 7), full: sha, day: day ? formatDate(day) : "" };
}

/** Steam's footer: small grey print, a row of links split by pipes, and the build. */
export function Footer() {
  const build = buildLine();
  return (
    <footer className="mt-10 border-t border-border bg-[hsl(var(--steam-panel-2))]">
      <div className="mx-auto w-full max-w-[80rem] px-4 py-8 text-[13px] text-subtle-foreground sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
          <div className="flex items-start gap-3">
            <span className="inline-flex h-9 w-9 shrink-0 overflow-hidden rounded-[2px] bg-black/30">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/steam/logo-avatar.png" alt="" width={36} height={36} className="h-full w-full object-cover" />
            </span>
            <p className="max-w-md leading-5">
              <span className="text-foreground">Muhammed Cengiz</span>, full-stack developer in the Greater
              Toronto Area. Canadian permanent resident, open to full-time roles.
            </p>
          </div>
          <p className="leading-5 md:text-right">
            <a href={profile.links.github} target="_blank" rel="noreferrer" className="hover:text-white light:hover:text-[hsl(var(--steam-link))]">
              GitHub
            </a>
            <span className="px-2 text-[#4f5b66]">|</span>
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="hover:text-white light:hover:text-[hsl(var(--steam-link))]">
              LinkedIn
            </a>
            <span className="px-2 text-[#4f5b66]">|</span>
            <a href={`mailto:${profile.links.email}`} className="inline-block hover:text-white light:hover:text-[hsl(var(--steam-link))]">
              {profile.links.email}
            </a>
          </p>
        </div>

        <nav aria-label="Footer" className="mt-5 border-t border-white/5 pt-4 leading-7 light:border-border">
          {links.map((l, i) => (
            <span key={l.href}>
              {i > 0 ? <span className="px-2 text-[#4f5b66]">|</span> : null}
              <Link href={l.href} className="hover:text-white light:hover:text-[hsl(var(--steam-link))]">
                {l.label}
              </Link>
            </span>
          ))}
        </nav>

        <div className="mt-3 flex flex-col gap-1 text-[12px] leading-5 sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} Muhammed Cengiz. Styled after Steam, which belongs to Valve; this site is not affiliated with Valve.
            {" "}Badge icons by Lorc and Delapouite from{" "}
            <a href="https://game-icons.net" target="_blank" rel="noreferrer" className="hover:text-white light:hover:text-[hsl(var(--steam-link))]">
              game-icons.net
            </a>
            ,{" "}
            <a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noreferrer" className="hover:text-white light:hover:text-[hsl(var(--steam-link))]">
              CC BY 3.0
            </a>
            .
          </p>
          <p>
            {build.sha ? (
              <>
                Build{" "}
                <a href={`${REPO}/commit/${build.full}`} target="_blank" rel="noreferrer" className="font-mono hover:text-white light:hover:text-[hsl(var(--steam-link))]">
                  {build.sha}
                </a>
              </>
            ) : (
              "Local build"
            )}
            {build.day ? `, ${build.day}` : null}
            <span className="px-2 text-[#4f5b66]">|</span>
            <a href={REPO} target="_blank" rel="noreferrer" className="hover:text-white light:hover:text-[hsl(var(--steam-link))]">
              Source
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
