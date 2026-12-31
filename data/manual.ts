/*
 * The Fine Manual: a booklet about the switches people flip because a game or an app told them to.
 *
 * Rules for every chapter: words a friend without a computer science degree understands, one thought to a page, figures
 * that run the real thing where a browser can, and a source for every claim at the end of the chapter. The text lies in
 * content/manual/<slug>.mdx, the figures in components/manual/<slug>/.
 */

export type Chapter = {
  slug: string;
  no: number;
  name: string;
  /** Under the name, and in the list of contents. */
  line: string;
  /** For search results and shared links. */
  about: string;
  /** Double pages of text, without the first and the last one of the chapter. */
  spreads: number;
  /** What a reader in a hurry came for. */
  hurry: { ask: string; answer: string }[];
  sources: { title: string; by: string; url: string }[];
};

export const chapters: Chapter[] = [
  {
    slug: "tpm",
    no: 1,
    name: "TPM 2.0",
    line: "The part of your PC that can keep a secret",
    about:
      "What TPM 2.0 is and why games ask for it, explained with a clerk in a booth, five tins of paint and a BIOS you can practise on.",
    spreads: 6,
    hurry: [
      {
        ask: "What did I switch on?",
        answer: "A small locked computer inside your computer. It keeps keys, uses them when asked and never hands one over.",
      },
      {
        ask: "Why does a game care?",
        answer:
          "A cheat runs on your PC, so it can make your PC lie. This part is hard to lie with, and it stays the same when somebody opens a new account.",
      },
      {
        ask: "Is it watching me?",
        answer: "No. It can't see your screen, your files or your games. It only answers when it is asked.",
      },
      {
        ask: "Can I just switch it on?",
        answer: "Most of the time, yes. Read page 14 first. There is one key you want to have on paper before you touch anything.",
      },
    ],
    sources: [],
  },
];

/** The cover is page 1 and the contents fill pages 2 and 3. Every chapter opens and closes with a double page of its own. */
export function firstPage(chapter: Chapter) {
  return chapters.filter(({ no }) => no < chapter.no).reduce((page, { spreads }) => page + 2 * (spreads + 2), 4);
}

export const lastPage = chapters.reduce((page, { spreads }) => page + 2 * (spreads + 2), 3);

export const chapterOf = (slug: string) => chapters.find((chapter) => chapter.slug === slug)!;
