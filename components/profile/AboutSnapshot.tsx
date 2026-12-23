import Link from "next/link";
import { bio, education, certificates } from "@/data/cv";

export function AboutSnapshot() {
  return (
    <section id="about" className="panel scroll-mt-20" aria-labelledby="about-heading">
      <div className="flex items-baseline justify-between gap-3 px-4 pb-2 pt-4">
        <h2 id="about-heading" className="profile-heading">
          About
        </h2>
        <Link href="/about" className="text-[13px] text-muted-foreground hover:text-white light:hover:text-foreground">
          Full bio and coursework
        </Link>
      </div>

      <div className="grid gap-4 px-4 pb-4 md:grid-cols-[1.5fr_1fr]">
        <div className="space-y-3">
          {bio.slice(0, 3).map((p) => (
            <p key={p.slice(0, 24)} className="text-[15px] leading-[1.65] text-subtle-foreground light:text-foreground/80">
              {p}
            </p>
          ))}
        </div>

        <div className="space-y-2">
          <div className="rounded-[2px] bg-black/20 p-3.5 light:bg-muted">
            <h3 className="text-[15px] text-white light:text-foreground">Education</h3>
            <p className="mt-1.5 text-[14px] text-foreground">{education.school}</p>
            <p className="text-[13px] text-muted-foreground">{education.program}</p>
            <p className="mt-1 text-[13px] text-muted-foreground">
              {education.status} {education.grad}
            </p>
            <p className="mt-2 text-[13px] text-[#d4a73a] light:text-[hsl(var(--steam-gold))]">
              Capstone ranked #1 of 50+ at the 2026 showcase
            </p>
          </div>
          <div className="rounded-[2px] bg-black/20 p-3.5 light:bg-muted">
            <h3 className="text-[15px] text-white light:text-foreground">Certificates</h3>
            <ul className="mt-1.5 space-y-1 text-[13px] text-subtle-foreground light:text-muted-foreground">
              {certificates.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
