import type { Entry } from "../data/words.ts";

/** Looks a word up: by its name, by what else people call it, and by what it means. The best match comes first. */
export function find<T extends Entry>(words: readonly T[], query: string): T[] {
  const wanted = query.trim().toLowerCase();
  const says = (text: string) => text.toLowerCase().includes(wanted);
  const rank = ({ name, also = [], means }: Entry) => {
    if ([name, ...also].some((one) => one.toLowerCase() === wanted)) return 0;
    return says(name) ? 1 : also.some(says) ? 2 : says(means) ? 3 : undefined;
  };
  return words
    .map((word) => ({ word, at: rank(word) }))
    .filter((match): match is { word: T; at: 0 | 1 | 2 | 3 } => match.at !== undefined)
    .sort((a, b) => a.at - b.at)
    .map(({ word }) => word);
}
