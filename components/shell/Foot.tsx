import Link from "next/link";
import skyline from "@/components/title/skyline.json";
import { profile } from "@/data/profile";
import { formatDate } from "@/lib/dates";
import { NAV } from "./nav";

const REPO = "https://github.com/Cengizbey-m/portfolio";

/** The end of every page: the street below the skyline of the title screen. */
export function Foot() {
  const { links } = profile;
  const commit = process.env.BUILD_SHA;
  const built = new Date(process.env.BUILD_DATE!).toLocaleDateString("en-CA", { timeZone: "America/Toronto" });
  return (
    <footer className="foot">
      <svg viewBox="0 206 1600 214" preserveAspectRatio="xMidYMax slice" className="-mb-px block aspect-[1600/214] min-h-24 w-full" aria-hidden="true">
        {/* The same houses, lower because they are farther away. One of them stands where the tower would not fit. */}
        <g transform="matrix(1 0 0 .6 0 168)">
          <path d={skyline.front + "M868 420V268h54V420z"} fill="var(--wall)" />
          <path d={skyline.lights} fill="var(--marigold)" />
        </g>
      </svg>
      <div className="on-wall">
        <div className="wrap grid gap-x-12 gap-y-10 pb-12 pt-12 md:grid-cols-[1.6fr_1fr_1fr]">
          <div>
            <p className="display h3">Muhammed Cengiz</p>
            <p className="mt-2 max-w-[38ch] text-soft">
              Full-stack developer in Toronto. Open to full-time roles, GTA or remote. Canadian permanent resident.
            </p>
          </div>
          <nav aria-label="Footer">
            <ul className="space-y-1.5">
              {[...NAV, { href: "/replay", label: "Year in code" }, { href: "/patch-notes", label: "Patch notes" }].map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="foot-link">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <ul className="space-y-1.5">
            <li>
              <a href={`mailto:${links.email}`} className="foot-link">
                {links.email}
              </a>
            </li>
            <li>
              <a href={links.linkedin} target="_blank" rel="noreferrer" className="foot-link">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={links.github} target="_blank" rel="noreferrer" className="foot-link">
                GitHub
              </a>
            </li>
          </ul>
        </div>
        <div className="wrap">
          <div className="flex flex-wrap justify-between gap-x-8 gap-y-1 border-t border-line py-5 text-[0.875rem] text-soft">
          <p>Drawn, written and built in Toronto. Type: Anybody and Albert Sans, both open source.</p>
          <p>
            Printed {formatDate(built)}
            {commit ? (
              <>
                {" from "}
                <a href={`${REPO}/commit/${commit}`} target="_blank" rel="noreferrer" className="link text-soft">
                  {commit.slice(0, 7)}
                </a>
              </>
            ) : null}
          </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
