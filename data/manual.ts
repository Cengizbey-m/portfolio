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
  hurry: { ask: string; /** May hold links: [page 14](#before) */ answer: string }[];
  sources: { title: string; by: string; url: string }[];
};

/** The day all sources were opened and compared with the text. */
export const checked = "December 31, 2026";

/** What the next chapters are about. */
export const soon = ["AI, one word at a time", "What an anti-cheat does in the kernel", "Ping", "The six digits on your phone"];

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
        answer:
          "A small locked computer inside your computer. It works with secret keys and never hands one over, not even to you.",
      },
      {
        ask: "Why does a game care?",
        answer:
          "A cheat can make your PC lie about itself, and this is the one part that is very hard to lie with. It is also still the same one when somebody comes back from a ban with a new account.",
      },
      {
        ask: "Is it watching me?",
        answer: "No. It has no idea what is on your screen or in your files. It waits until a program asks it for something.",
      },
      {
        ask: "Can I just switch it on?",
        answer:
          "Most of the time, yes. But read [page 14](#before) first, because there is one key you want to have on paper before you touch anything.",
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
        title: "BitLocker Drive Encryption, and which Windows has it",
        by: "Microsoft",
        url: "https://support.microsoft.com/en-us/windows/security/encryption/bitlocker-drive-encryption",
      },
      {
        title: "Device Encryption, the one on Windows Home",
        by: "Microsoft",
        url: "https://support.microsoft.com/en-us/windows/security/encryption/device-encryption-in-windows",
      },
      {
        title: "Enable TPM 2.0 on your PC",
        by: "Microsoft",
        url: "https://support.microsoft.com/en-us/windows/security/devicesecurity/enable-tpm-2-0-on-your-pc",
      },
      {
        title: "Enable TPM 2.0, with the menus of the board makers",
        by: "Riot Games",
        url: "https://support.riotgames.com/en-us/riot/client/tpm-20-guide",
      },
      {
        title: "Secure Boot, and how to find the name of your board",
        by: "Riot Games",
        url: "https://support.riotgames.com/en-us/riot/client/secure-boot-guide",
      },
      {
        title: "/dev: Vanguard x LoL",
        by: "Riot Games, 2024",
        url: "https://www.leagueoflegends.com/en-us/news/dev/dev-vanguard-x-lol/",
      },
      { title: "TPM Report", by: "Activision", url: "https://support.activision.com/tpm-report" },
      {
        title: "TPM 2.0 and Secure Boot for Call of Duty",
        by: "Activision, 2026",
        url: "https://support.activision.com/articles/trusted-platform-module-and-secure-boot",
      },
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
  {
    slug: "secure-boot",
    no: 2,
    name: "Secure Boot",
    line: "The bouncer who is up before Windows",
    about:
      "What Secure Boot is and why games ask for it, explained with a bouncer in rubber boots, a guest in a long coat and a BIOS you can practise on.",
    ink: "teal",
    spreads: 6,
    hurry: [
      {
        ask: "What does it do?",
        answer: "Before Windows starts, your PC only runs programs that are signed by somebody it knows.",
      },
      {
        ask: "Why does a game care?",
        answer:
          "A cheat that starts before Windows can hide from everything that comes later, and that includes the anti-cheat. Secure Boot keeps it from starting there.",
      },
      {
        ask: "Isn’t that the same as TPM 2.0?",
        answer:
          "No, although games often ask for both. The TPM can tell somebody afterwards what has started on your PC. Secure Boot decides who may start in the first place.",
      },
      {
        ask: "Can I just switch it on?",
        answer:
          "On a newer PC, most of the time. Read [page 30](#before) first, though. On some older PCs, Windows won’t start after you flip it.",
      },
    ],
    sources: [
      {
        title: "Secure the Windows boot process",
        by: "Microsoft",
        url: "https://learn.microsoft.com/en-us/windows/security/operating-system-security/system-security/secure-the-windows-10-boot-process",
      },
      {
        title: "Secure boot, for the makers of PCs",
        by: "Microsoft",
        url: "https://learn.microsoft.com/en-us/windows-hardware/design/device-experiences/oem-secure-boot",
      },
      {
        title: "A Message About Vanguard From Our Security & Privacy Teams",
        by: "Riot Games, 2020",
        url: "https://www.riotgames.com/en/news/a-message-about-vanguard-from-our-security-privacy-teams",
      },
      {
        title: "Secure Boot information",
        by: "EA, 2025",
        url: "https://www.ea.com/games/battlefield/battlefield-6/news/secure-boot-information",
      },
      {
        title: "UEFI Secure Boot",
        by: "Ubuntu",
        url: "https://documentation.ubuntu.com/security/security-features/platform-protections/secure-boot/",
      },
      {
        title: "BlackLotus UEFI bootkit: Myth confirmed",
        by: "ESET, 2023",
        url: "https://www.eset.com/blog/en/research/blacklotus-uefi-bootkit-myth-confirmed/",
      },
      {
        title: "Forgotten UEFI shims undermining Secure Boot",
        by: "ESET, 2026",
        url: "https://www.eset.com/blog/en/research/forgotten-uefi-shims-undermining-secure-boot/",
      },
      {
        title: "Windows Secure Boot certificate expiration and CA updates",
        by: "Microsoft",
        url: "https://support.microsoft.com/en-us/servicing/os/secure-boot/2025/06/windows-secure-boot-certificate-expiration-and-ca-updates",
      },
      {
        title: "When Secure Boot certificates expire on Windows devices",
        by: "Microsoft",
        url: "https://support.microsoft.com/en-us/servicing/os/secure-boot/2026/02/when-secure-boot-certificates-expire-on-windows-devices",
      },
      {
        title: "How to manage the Windows Boot Manager revocations",
        by: "Microsoft",
        url: "https://support.microsoft.com/help/5025885",
      },
      {
        title: "Certificate update status in the Windows Security app",
        by: "Microsoft",
        url: "https://support.microsoft.com/en-us/servicing/os/secure-boot/2026/03/secure-boot-certificate-update-status-in-the-windows-security-app",
      },
      {
        title: "Questions about the update process, number 7 is the trap",
        by: "Microsoft",
        url: "https://support.microsoft.com/en-us/servicing/os/secure-boot/2025/09/frequently-asked-questions-about-the-secure-boot-update-process",
      },
      {
        title: "Secure Boot, step by step",
        by: "Riot Games",
        url: "https://support.riotgames.com/en-us/riot/client/secure-boot-guide",
      },
      {
        title: "MBR2GPT",
        by: "Microsoft",
        url: "https://learn.microsoft.com/en-us/windows/deployment/mbr-to-gpt",
      },
      {
        title: "How to enable or disable Secure Boot",
        by: "ASUS",
        url: "https://www.asus.com/support/faq/1049829/",
      },
      {
        title: "How to enable Secure Boot, on MSI",
        by: "NZXT",
        url: "https://support.nzxt.com/hc/en-us/articles/40024218163483-How-to-enable-Secure-Boot-on-your-Gaming-PC-MSI",
      },
      {
        title: "How to enable Secure Boot and TPM 2.0 on Gigabyte",
        by: "Gigabyte",
        url: "https://www.gigabyte.com/Support/Consumer/FAQ/4395",
      },
      {
        title: "How to enable Secure Boot",
        by: "ASRock",
        url: "https://www.asrock.com/support/faq.asp?id=531",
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
