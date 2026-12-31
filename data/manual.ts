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
  /** The colour of its first picture and of its tab. */
  ink: "marigold" | "teal" | "tomato" | "sky" | "green" | "violet";
  /** Double pages of text, without the first and the last one of the chapter. */
  spreads: number;
  /** What a reader in a hurry came for. */
  hurry: { ask: string; answer: string }[];
  sources: { title: string; by: string; url: string }[];
};

/** The day all sources were opened and compared with the text. */
export const checked = "December 31, 2026";

/** What the next chapters are about. */
export const soon = [
  "Secure Boot",
  "AI, one word at a time",
  "What an anti-cheat does in the kernel",
  "Ping",
  "The six digits on your phone",
];

export const chapters: Chapter[] = [
  {
    slug: "tpm",
    no: 1,
    name: "TPM 2.0",
    line: "The part of your PC that can keep a secret",
    about:
      "What TPM 2.0 is and why games ask for it, explained with a clerk in a booth, five tins of paint and a BIOS you can practise on.",
    ink: "marigold",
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
        answer:
          "Most of the time, yes. Read page 14 first. There is one key you want to have on paper before you touch anything.",
      },
    ],
    sources: [
      {
        title: "How Windows uses the TPM",
        by: "Microsoft",
        url: "https://learn.microsoft.com/en-us/windows/security/hardware-security/tpm/how-windows-uses-the-tpm",
      },
      {
        title: "Trusted Platform Module (TPM) fundamentals",
        by: "Microsoft",
        url: "https://learn.microsoft.com/en-us/windows/security/hardware-security/tpm/tpm-fundamentals",
      },
      {
        title: "Understand PCR banks on TPM 2.0 devices",
        by: "Microsoft",
        url: "https://learn.microsoft.com/en-us/windows/security/hardware-security/tpm/switch-pcr-banks-on-tpm-2-0-devices",
      },
      {
        title: "TPM recommendations",
        by: "Microsoft",
        url: "https://learn.microsoft.com/en-us/windows/security/hardware-security/tpm/tpm-recommendations",
      },
      {
        title: "Troubleshoot the TPM",
        by: "Microsoft",
        url: "https://learn.microsoft.com/en-us/windows/security/hardware-security/tpm/initialize-and-configure-ownership-of-the-tpm",
      },
      {
        title: "BitLocker recovery overview",
        by: "Microsoft",
        url: "https://learn.microsoft.com/en-us/windows/security/operating-system-security/data-protection/bitlocker/recovery-overview",
      },
      {
        title: "Find your BitLocker recovery key",
        by: "Microsoft",
        url: "https://support.microsoft.com/en-us/windows/security/encryption/find-your-bitlocker-recovery-key",
      },
      {
        title: "Enable TPM 2.0, with the menus of the board makers",
        by: "Riot Games",
        url: "https://support.riotgames.com/en-us/riot/client/tpm-20-guide",
      },
      {
        title: "/dev: Vanguard x LoL",
        by: "Riot Games, 2024",
        url: "https://www.leagueoflegends.com/en-us/news/dev/dev-vanguard-x-lol/",
      },
      { title: "TPM Report", by: "Activision", url: "https://support.activision.com/tpm-report" },
      {
        title: "Secure Boot information",
        by: "EA, 2025",
        url: "https://www.ea.com/games/battlefield/battlefield-6/news/secure-boot-information",
      },
      {
        title: "Which ASUS model supports Windows 11 and how to set up TPM 2.0",
        by: "ASUS",
        url: "https://www.asus.com/support/faq/1046215/",
      },
      {
        title: "What is Intel Platform Trust Technology",
        by: "Intel",
        url: "https://www.intel.com/content/www/us/en/support/articles/000094205/processors/intel-core-processors.html",
      },
      {
        title: "The Ryzen TPM stuttering bug is finally fixed on Windows 11",
        by: "Digital Trends, 2022",
        url: "https://www.digitaltrends.com/computing/ryzen-tpm-stuttering-bug-windows-11-patch/",
      },
    ],
  },
];

/** The cover is page 1 and the contents fill pages 2 and 3. Every chapter opens and closes with a double page of its own. */
export function firstPage(chapter: Chapter) {
  return chapters.filter(({ no }) => no < chapter.no).reduce((page, { spreads }) => page + 2 * (spreads + 2), 4);
}

export const lastPage = chapters.reduce((page, { spreads }) => page + 2 * (spreads + 2), 3);

export const chapterOf = (slug: string) => chapters.find((chapter) => chapter.slug === slug)!;
