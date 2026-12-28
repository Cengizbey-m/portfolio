import type { Metadata } from "next";
import Link from "next/link";
import { Cover, Moving, Spine } from "@/components/project/Cover";
import { projects } from "@/data/projects";
import "@/components/project/rack.css";

export const metadata: Metadata = {
  title: "Projects",
  description: "Ten projects in ten boxes. Eight of them run right now, and four can be read line by line.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <div className="on-wall">
      <div className="wrap section">
        <h1 className="display h1">Projects</h1>
        <p className="lead mt-5 text-soft">
          Eight of the ten run right now. Four are open source, so you can read every line.
        </p>
        <ul className="rack">
          {projects.map((p) => (
            <li key={p.slug} style={{ "--ground": p.colours.ground, "--type": p.colours.type } as React.CSSProperties}>
              <Link href={`/projects/${p.slug}`} className="tile">
                <span className="tile-body">
                  <Moving slug={p.slug}>
                    <Cover slug={p.slug} sizes="(max-width: 639px) 44vw, (max-width: 1023px) 29vw, 230px" eager={p.no < 6} className="box-front" />
                  </Moving>
                  <Spine name={p.name} no={p.no} />
                </span>
                <span className="tile-words">
                  <span className="display h3">{p.name}</span>
                  <span className="block text-soft">{p.subtitle}</span>
                </span>
              </Link>
              <p className="tile-links">
                {p.links.live ? (
                  <a href={p.links.live.href} target="_blank" rel="noreferrer" className="link">
                    Live<span className="sr-only">: {p.name}</span>
                  </a>
                ) : null}
                {p.links.code ? (
                  <a href={p.links.code} target="_blank" rel="noreferrer" className="link">
                    Code<span className="sr-only"> of {p.name}</span>
                  </a>
                ) : null}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
