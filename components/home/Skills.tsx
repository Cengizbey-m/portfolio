import Link from "next/link";
import { projects } from "@/data/projects";
import { fromClass, skillGroups } from "@/data/skills";

/** Skills without stars or bars: the numbers behind each one are the boxes it was used in. */
export function Skills() {
  return (
    <section className="on-wall" aria-labelledby="skills">
      <div className="wrap section">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-3">
          <h2 id="skills" className="display h2">
            Skills
          </h2>
          <p className="lead max-w-[44ch] text-soft">The numbers are the boxes I used it in. Every one opens the project.</p>
        </div>
        <div className="mt-10 grid gap-x-14 gap-y-10 md:grid-cols-2 xl:grid-cols-3">
          {skillGroups.map((group) => (
            <div key={group.title}>
              <h3 className="display h3">{group.title}</h3>
              <ul className="mt-3 border-t border-line">
                {group.skills.map((skill) => (
                  <li key={skill.name} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 border-b border-line py-2.5">
                    <span>{skill.name}</span>
                    <span className="ml-auto flex gap-1">
                      {skill.boxes.map((no) => (
                        <Stamp key={no} no={no} />
                      ))}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-10">
          <span className="font-semibold">From class, in no box yet:</span> <span className="text-soft">{fromClass.join(", ")}.</span>
        </p>
      </div>
    </section>
  );
}

function Stamp({ no }: { no: number }) {
  const { slug, name, colours } = projects[no - 1];
  return (
    <Link href={`/projects/${slug}`} title={name} className="stamp" style={{ background: colours.ground, color: colours.type }}>
      <span aria-hidden="true">{no}</span>
      <span className="sr-only">{name}</span>
    </Link>
  );
}
