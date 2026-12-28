import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Cover, StandingBox } from "@/components/project/Cover";
import { Shots } from "@/components/project/Shots";
import { inWorldOf } from "@/components/shelf/world";
import { getProject, projects, type Project } from "@/data/projects";
import { shots } from "@/data/shots";
import { formatDate } from "@/lib/dates";
import { Story } from "@/lib/story";
import "@/components/project/project.css";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};
  const card = { url: `/share/${p.slug}.jpg`, width: 1200, height: 630, alt: `The cover of ${p.name}: ${p.drawing}` };
  return {
    title: `${p.name}: ${p.subtitle}`,
    description: p.short,
    alternates: { canonical: `/projects/${p.slug}` },
    openGraph: { type: "article", siteName: "Muhammed Cengiz", locale: "en_CA", images: [card] },
    twitter: { card: "summary_large_image", images: [card] },
  };
}

export default async function ProjectPage({ params }: Props) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  return (
    <>
      <header className="opened" style={inWorldOf(p)}>
        <p className="opened-no display" aria-hidden="true">
          {p.no}
        </p>
        <div className="wrap opened-grid">
          <div className="opened-words">
            <h1 className="display opened-name">{p.name}</h1>
            <p className="opened-what">{p.subtitle}</p>
            <p className="display opened-claim">{p.claim}</p>
            <p className="lead">{p.short}</p>
            <Links project={p} />
          </div>
          <StandingBox project={p} />
        </div>
      </header>
      <dl className="opened-facts">
        <div className="wrap">
          <Fact name="My role">{p.facts.role}</Fact>
          <Fact name="Kind">{p.facts.kind}</Fact>
          <Fact name="State">{p.facts.status}</Fact>
          <Fact name="Time">{p.facts.since}</Fact>
          <Fact name="Built with">{p.builtWith.join(", ")}</Fact>
        </div>
      </dl>
      <div className="wrap in-box">
        <section aria-labelledby="problem">
          <h2 id="problem" className="display h2">
            The problem
          </h2>
          <p className="lead mt-5">{p.problem}</p>
        </section>
        <section aria-labelledby="in-the-box">
          <h2 id="in-the-box" className="display h2">
            In the box
          </h2>
          <ul className="cursor-list mt-5">
            {p.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </section>
      </div>
      <section className="on-wall" aria-labelledby="pictures">
        <div className="wrap section">
          <h2 id="pictures" className="display h2">
            Pictures
          </h2>
          <Shots shots={shots[p.slug]} name={p.name} />
        </div>
      </section>
      <div className="wrap section manual">
        <article className="prose">
          <Story slug={p.slug} />
        </article>
        <SmallPrint project={p} />
      </div>
      <NextBox project={projects[p.no % projects.length]} />
    </>
  );
}

function Fact({ name, children }: { name: string; children: React.ReactNode }) {
  return (
    <div>
      <dt>{name}</dt>
      <dd>{children}</dd>
    </div>
  );
}

function Links({ project: { links } }: { project: Project }) {
  const buttons = [
    links.live && { ...links.live, main: true },
    links.code && { label: "Read the code", href: links.code, main: !links.live },
    links.more && { ...links.more, main: false },
  ].filter((b) => !!b);
  return buttons.length ? (
    <p className="mt-8 flex flex-wrap gap-3">
      {buttons.map(({ label, href, main }) => (
        <a key={href} href={href} className={main ? "btn" : "btn btn-line"} {...(href.startsWith("/") ? {} : { target: "_blank", rel: "noreferrer" })}>
          {label}
        </a>
      ))}
    </p>
  ) : null;
}

function SmallPrint({ project: p }: { project: Project }) {
  return (
    <aside className="small-print" aria-label="Small print">
      <h2 className="display h3">What it needs</h2>
      <dl>
        {p.run.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      {p.history.length ? (
        <>
          <h2 className="display h3">History</h2>
          <ol>
            {p.history.map(({ date, when, title }) => (
              <li key={date + title}>
                <time dateTime={date}>{when ?? formatDate(date)}</time>
                {title}
              </li>
            ))}
          </ol>
        </>
      ) : null}
      {p.note || p.assistant ? <h2 className="display h3">Good to know</h2> : null}
      {p.note ? <p>{p.note}</p> : null}
      {p.assistant ? <p>{p.assistant}</p> : null}
    </aside>
  );
}

function NextBox({ project: p }: { project: Project }) {
  return (
    <nav aria-label="Other projects" className="next-box" style={inWorldOf(p)}>
      <div className="wrap">
        <Link href={`/projects/${p.slug}`} className="next-box-link">
          <Cover slug={p.slug} sizes="180px" />
          <span>
            <span className="next-box-label">The next box</span>
            <span className="display next-box-name">{p.name}</span>
            <span className="block">{p.subtitle}</span>
          </span>
        </Link>
        <Link href="/projects" className="btn btn-line">
          All ten boxes
        </Link>
      </div>
    </nav>
  );
}
