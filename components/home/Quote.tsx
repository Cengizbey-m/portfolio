import { quote } from "@/data/cv";

export function Quote() {
  return (
    <figure className="quote">
      <div className="wrap section grid items-start gap-x-14 gap-y-8 lg:grid-cols-[15rem_minmax(0,1fr)]">
        <svg viewBox="0 0 200 92" className="w-44 lg:w-full" aria-hidden="true">
          <circle cx="46" cy="46" r="42" fill="var(--paper)" stroke="var(--tomato)" strokeWidth="7" />
          <circle cx="154" cy="46" r="42" fill="var(--paper)" stroke="var(--tomato)" strokeWidth="7" />
          <path d={`${MARK(22, 28)}${MARK(48, 28)}`} fill="var(--ink)" />
          <path d={`${MARK(22, 28)}${MARK(48, 28)}`} fill="var(--ink)" transform="rotate(180 100 46)" />
        </svg>
        <div>
          <blockquote>
            <p className="display text-[clamp(1.5rem,3vw,2.5rem)] font-extrabold leading-[1.18]">{quote.words}</p>
          </blockquote>
          <figcaption className="mt-6">
            <span className="font-bold">{quote.who}</span>
            <span className="block">{quote.what}</span>
          </figcaption>
        </div>
      </div>
    </figure>
  );
}

/** One opening quotation mark, 20 wide and 36 high. */
const MARK = (x: number, y: number) =>
  `M${x + 18} ${y}C${x + 6} ${y + 3} ${x} ${y + 12} ${x} ${y + 24}A10 10 0 1 0 ${x + 11} ${y + 14}C${x + 11} ${y + 9} ${x + 14} ${y + 6} ${x + 20} ${y + 5}z`;
