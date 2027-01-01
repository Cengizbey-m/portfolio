import Link from "next/link";
import { chapters } from "@/data/manual";

/** The coloured tabs on the edge of the booklet. A phone only has room for the numbers of the other chapters. */
export function Tabs({ here }: { here?: string }) {
  return (
    <nav className="fm-tabs" aria-label="The Fine Manual" data-front={!here || undefined}>
      <ul>
        <li>
          <Link href="/manual" aria-current={here ? undefined : "page"} data-ink="paper">
            Contents
          </Link>
        </li>
        {chapters.map(({ slug, no, name, ink }) => (
          <li key={slug}>
            <Link href={`/manual/${slug}`} aria-current={here === slug ? "page" : undefined} data-ink={ink}>
              {no} <span className="fm-tabs-name">{name}</span>
            </Link>
          </li>
        ))}
        <li>
          <Link href="/manual#words" data-ink="ink">
            Words
          </Link>
        </li>
      </ul>
    </nav>
  );
}
