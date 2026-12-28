import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";
import { shots } from "@/data/shots";
import { barcode } from "@/lib/code39";
import { inWorldOf } from "./world";

/** The back of a box: what it is, what I did, how you can check it, three pictures and a barcode. */
export function Back({ project: p }: { project: Project }) {
  const [main, ...small] = shots[p.slug];
  return (
    <article className="back" style={inWorldOf(p)}>
      <div className="wrap back-grid">
        <div className="back-words">
          <p className="back-name">
            {p.name} <span>{p.subtitle}</span>
          </p>
          <h3 className="display back-claim">{p.claim}</h3>
          <p className="lead mt-4">{p.short}</p>
          <dl className="back-facts">
            <div>
              <dt>My part</dt>
              <dd>{p.mine}</dd>
            </div>
            <div>
              <dt>Proof</dt>
              <dd>{p.proof}</dd>
            </div>
          </dl>
          <p className="mt-7 flex flex-wrap gap-3">
            <Link href={`/projects/${p.slug}`} className="btn">
              Open the box
            </Link>
            {p.links.live ? (
              <a href={p.links.live.href} target="_blank" rel="noreferrer" className="btn btn-line">
                {p.links.live.label}
              </a>
            ) : null}
            {p.links.code ? (
              <a href={p.links.code} target="_blank" rel="noreferrer" className="btn btn-line">
                Read the code
              </a>
            ) : null}
          </p>
        </div>
        <div className="back-shots">
          {[main, ...small.slice(0, 2)].map(({ src, alt }, i) => (
            <Image key={i} src={src} alt={alt} sizes={i ? "(max-width: 1023px) 46vw, 290px" : "(max-width: 1023px) 92vw, 600px"} />
          ))}
        </div>
        <Strip project={p} />
      </div>
    </article>
  );
}

/** The small print at the bottom of every box. */
function Strip({ project: p }: { project: Project }) {
  const code = `${p.name.normalize("NFD").replace(/[^\w ]/g, "")}-${p.no}`;
  const bars = barcode(code, 40);
  return (
    <div className="back-strip">
      <p className="mark">
        <b>{p.mark.letter}</b>
        <small>{p.mark.word}</small>
      </p>
      <p>{p.mark.means}</p>
      <ul className="back-built" aria-label="Built with">
        {p.builtWith.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
      <p className="barcode" aria-hidden="true">
        <svg viewBox={`-8 -5 ${bars.width + 16} 45`} width={bars.width + 16} height="45">
          <path d={bars.path} />
        </svg>
        {code.toUpperCase()}
      </p>
    </div>
  );
}
