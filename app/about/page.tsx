import Link from "next/link";
import { bio, education, certificates } from "@/data/cv";

export const metadata = {
  title: "About",
  description:
    "Full-stack developer in the Greater Toronto Area. Sheridan SDNE graduate, capstone ranked #1 of 50+, Canadian permanent resident.",
};

// Laid out like a Steam store page: the long text on the left, the facts box
// and the tags on the right. Evidence for each tag is on the home page's Skills
// panel, which links every skill to the project where it was used.
const tags = [
  "Next.js",
  "TypeScript",
  "React",
  "Node.js",
  "PostgreSQL",
  "Prisma",
  "Stripe",
  "REST APIs",
  "Auth and access control",
  "Jest",
  "jest-axe",
  "Networking",
  "Subnetting",
  "IPv6",
  "Linux",
];

const facts: [string, string][] = [
  ["Role", "Full-stack developer"],
  ["Based in", "Greater Toronto Area"],
  ["Work status", "Canadian permanent resident"],
  ["School", `${education.school}, ${education.grad}`],
  ["Program", "Software Development and Network Engineering"],
];

export default function AboutPage() {
  return (
    <div className="space-y-4">
      <header>
        <nav aria-label="Breadcrumb" className="text-[12px] text-muted-foreground">
          <Link href="/" className="hover:text-white light:hover:text-foreground">Profile</Link>
          <span className="px-1.5">&gt;</span>
          <span>About</span>
        </nav>
        <h1 className="mt-1 text-[26px] font-normal leading-tight text-white light:text-foreground sm:text-[30px]">
          About Muhammed Cengiz
        </h1>
      </header>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="min-w-0 space-y-4">
          <section className="panel p-4" aria-labelledby="about-heading">
            <h2 id="about-heading" className="steam-heading">About this developer</h2>
            <div className="mt-3 space-y-3">
              {bio.map((p) => (
                <p key={p.slice(0, 24)} className="text-[15px] leading-[1.65] text-subtle-foreground light:text-muted-foreground">
                  {p}
                </p>
              ))}
            </div>
          </section>

          <section className="panel p-4" aria-labelledby="highlights-heading">
            <h2 id="highlights-heading" className="steam-heading">Highlights</h2>
            <ul className="mt-3 space-y-3 text-[15px] leading-[1.6] text-subtle-foreground light:text-muted-foreground">
              <li>
                <span className="text-white light:text-foreground">Capstone ranked #1 of 50+.</span>{" "}
                Feather was picked for the showcase round and judged first overall at Sheridan&rsquo;s 2026
                capstone showcase, at the end of a full year of work. Graded 97/100 in the final term, up from
                94/100 for the prototype.
              </li>
              <li>
                <span className="text-white light:text-foreground">
                  {education.credential}, {education.program}.
                </span>{" "}
                {education.school}, {education.location}. {education.status} {education.grad}.
              </li>
              <li>
                <span className="text-white light:text-foreground">Canadian permanent resident.</span>{" "}
                Authorized to work anywhere in Canada with no sponsorship or work permit required.
              </li>
            </ul>
          </section>

          <section id="coursework" className="panel scroll-mt-24 p-4" aria-labelledby="coursework-heading">
            <h2 id="coursework-heading" className="steam-heading">Relevant coursework</h2>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[14px] leading-[1.55] text-subtle-foreground marker:text-[#4b6b85] light:text-muted-foreground">
              {education.coursework.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="space-y-4" aria-label="Details">
          <section className="panel p-4">
            <dl className="space-y-2 text-[14px]">
              {facts.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[96px_1fr] gap-2">
                  <dt className="text-muted-foreground">{k}</dt>
                  <dd className="text-foreground">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-4 flex gap-2">
              <Link href="/resume" className="steam-btn-soft h-9 flex-1 text-[14px]">
                Resume
              </Link>
              <Link href="/contact" className="steam-btn-soft h-9 flex-1 text-[14px]">
                Contact
              </Link>
            </div>
          </section>

          <section id="skills" className="panel scroll-mt-24 p-4">
            <h2 className="text-[13px] text-muted-foreground">Tags for this developer:</h2>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {tags.map((t) => (
                <li key={t} className="steam-tag">{t}</li>
              ))}
            </ul>
            <p className="mt-3 text-[13px] text-muted-foreground">
              Each one is tied to a project in the{" "}
              <Link href="/#skills" className="text-[hsl(var(--steam-link))] hover:underline">skills panel</Link>.
            </p>
          </section>

          <section id="certificates" className="panel scroll-mt-24 p-4">
            <h2 className="text-[13px] text-muted-foreground">Certificates</h2>
            <ul className="mt-2 space-y-2 text-[14px] leading-[1.45] text-foreground">
              {certificates.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </section>
        </aside>
      </div>
    </div>
  );
}
