import localFont from "next/font/local";
import { profile } from "@/data/profile";
import { contact, education, experience, projects, role, skills, summary, type Entry } from "@/data/resume";
import "./paper.css";

// The fonts of the site with their weight frozen. Out of a variable font a PDF gets drawings instead of letters, and
// some of the programs that sort resumes stumble over those.
const text = localFont({
  src: [
    { path: "./fonts/albert-400.woff2", weight: "400" },
    { path: "./fonts/albert-700.woff2", weight: "700" },
  ],
  variable: "--paper-text",
  preload: false,
});
const headline = localFont({ src: "./fonts/anybody-900.woff2", weight: "900", variable: "--paper-name", preload: false });

const bare = (href: string) => href.replace(/^https:\/\/(www\.)?|\/$/g, "");

/** The resume as one sheet of Letter paper: what is on the screen is what comes out of the printer. */
export function Paper() {
  const { name, links } = profile;
  const site = "https://muhammedcengiz.vercel.app";
  return (
    <article className={`paper ${text.variable} ${headline.variable}`} aria-label="Resume">
      <header>
        <h2 className="paper-name">{name}</h2>
        <p className="paper-role">{role}</p>
        <p>
          {contact.place} | {contact.phone} | <a href={`mailto:${links.email}`}>{links.email}</a>
        </p>
        <p>
          <a href={site}>{bare(site)}</a> | <a href={links.linkedin}>{bare(links.linkedin)}</a> | <a href={links.github}>{bare(links.github)}</a>
        </p>
      </header>

      <Part title="Summary">
        <p>{summary}</p>
      </Part>

      <Part title="Skills">
        <dl className="paper-skills">
          {skills.map(([group, tools]) => (
            <div key={group}>
              <dt>{group}</dt>
              <dd>{tools}</dd>
            </div>
          ))}
        </dl>
      </Part>

      <Part title="Experience">{experience.map(entry)}</Part>
      <Part title="Projects">{projects.map(entry)}</Part>

      <Part title="Education">
        <div className="paper-entry">
          <h4>
            <b>{education.school}</b> | {education.place} <span>{education.when}</span>
          </h4>
          <p>{education.what}</p>
          {education.more.map(([what, list]) => (
            <p key={what}>
              <b>{what}:</b> {list}
            </p>
          ))}
        </div>
      </Part>
    </article>
  );
}

function Part({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h3>{title}</h3>
      {children}
    </section>
  );
}

const entry = ({ title, where, when, line, links, bullets }: Entry) => (
  <div key={title} className="paper-entry">
    <h4>
      <b>{title}</b> | {where} <span>{when}</span>
    </h4>
    <p className="paper-line">
      {line}
      {links.map(({ label, href }) => (
        <span key={href}>
          {" "}
          | <a href={href}>{label}</a>
        </span>
      ))}
    </p>
    <ul>
      {bullets.map((bullet) => (
        <li key={bullet}>{bullet}</li>
      ))}
    </ul>
  </div>
);
