import { Hand } from "./Hand";

/** What to do with the figure on the page next to it. */
export function Try({ children }: { children: React.ReactNode }) {
  return (
    <div className="fm-try">
      <Hand />
      <div>{children}</div>
    </div>
  );
}
