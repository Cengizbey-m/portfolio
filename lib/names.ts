/** The three names of Microsoft from 2011 that every PC with Windows was delivered with, and the last day of each. */
export const names = [
  { name: "KEK CA 2011", signs: "New lists for the bouncer", until: "2026-06-24" },
  { name: "UEFI CA 2011", signs: "Loaders of others, like Linux", until: "2026-06-27" },
  { name: "Windows PCA 2011", signs: "The loader of Windows", until: "2026-10-19" },
] as const;

export type Pc = {
  /** The names from 2023 have arrived, and Windows starts with its new loader. */
  renewed: boolean;
  /** Somebody has set the BIOS back to defaults that are older than the new names. */
  reset: boolean;
};

/** What still works on a day. The days are written like 2026-12-31, so they can be compared as they are. */
export function stateOn(day: string, { renewed, reset }: Pc) {
  const [lists, , windows] = names;
  return {
    starts: !(renewed && reset),
    lists: renewed || day <= lists.until,
    loader: renewed || day <= windows.until,
  };
}
