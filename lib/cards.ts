/** The cards from 2011 that are in nearly every PC with Windows, and the last day of each. */
export const cards = [
  { name: "KEK CA 2011", job: "New lists for the doorman", until: "2026-06-24" },
  { name: "UEFI CA 2011", job: "Loaders of others, Linux too", until: "2026-06-27" },
  { name: "Windows PCA 2011", job: "The loader of Windows", until: "2026-10-19" },
] as const;

export type Pc = {
  /** The cards from 2023 have arrived, and Windows starts with its new loader. */
  renewed: boolean;
  /** Somebody has set the BIOS back to defaults that are older than the new cards. */
  reset: boolean;
};

/** What still works on a day. The days are written like 2026-12-31, so they can be compared as they are. */
export function stateOn(day: string, { renewed, reset }: Pc) {
  const [lists, , windows] = cards;
  return {
    starts: !(renewed && reset),
    lists: renewed || day <= lists.until,
    loader: renewed || day <= windows.until,
  };
}
