import { wordOf } from "@/data/words";

/** A word with a slip of paper behind it. The browser does the opening, the closing and the Escape key. */
export function Word({ is, children }: { is: string; children: React.ReactNode }) {
  const { name, means } = wordOf(is);
  return (
    <>
      <button type="button" className="fm-word" popoverTarget={`word-${is}`}>
        {children}
      </button>
      <span id={`word-${is}`} popover="auto" className="fm-slip">
        <b>{name}</b> {means}
      </span>
    </>
  );
}
