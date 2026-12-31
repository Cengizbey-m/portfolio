/** A switch in the BIOS: the way through the menus, with the switch itself at the end, and what it has to say. */
export type Switch = { path: readonly string[]; set: string };

export type Board = { maker: string; chip: "Intel" | "AMD"; tpm: Switch };

/** The key that opens the BIOS while the logo shows. */
export const keys: Readonly<Record<string, string>> = { ASUS: "Del", MSI: "Del", Gigabyte: "Del", ASRock: "F2 or Del" };

/**
 * Where the TPM sits on boards you can buy in a shop. Checked against Riot's TPM guide and the makers' manuals on
 * December 31, 2026. Menus differ from board to board.
 */
export const boards: readonly Board[] = [
  { maker: "ASUS", chip: "Intel", tpm: { path: ["Advanced", "PCH-FW Configuration", "PTT"], set: "Enabled" } },
  { maker: "ASUS", chip: "AMD", tpm: { path: ["Advanced", "AMD fTPM Configuration", "AMD fTPM switch"], set: "Enabled" } },
  {
    maker: "MSI",
    chip: "Intel",
    tpm: { path: ["Settings", "Security", "Trusted Computing", "TPM Device Selection"], set: "PTT" },
  },
  {
    maker: "MSI",
    chip: "AMD",
    tpm: { path: ["Settings", "Security", "Trusted Computing", "TPM Device Selection"], set: "AMD CPU fTPM" },
  },
  {
    maker: "Gigabyte",
    chip: "Intel",
    tpm: { path: ["Settings", "Miscellaneous", "Intel Platform Trust Technology"], set: "Enabled" },
  },
  { maker: "Gigabyte", chip: "AMD", tpm: { path: ["Settings", "Miscellaneous", "AMD CPU fTPM"], set: "Enabled" } },
  { maker: "ASRock", chip: "Intel", tpm: { path: ["Security", "Intel Platform Trust Technology"], set: "Enabled" } },
  { maker: "ASRock", chip: "AMD", tpm: { path: ["Advanced", "CPU Configuration", "AMD fTPM Switch"], set: "AMD CPU fTPM" } },
];

/**
 * Secure Boot, and the old way to start that has to go first. The same for both kinds of processors. From the support
 * pages of ASUS, ASRock and NZXT (for MSI) and Gigabyte's manual, read on December 31, 2026.
 */
export const doors: Readonly<Record<string, { csm: Switch; secureBoot: Switch }>> = {
  ASUS: {
    csm: { path: ["Boot", "CSM", "Launch CSM"], set: "Disabled" },
    secureBoot: { path: ["Boot", "Secure Boot", "OS Type"], set: "Windows UEFI mode" },
  },
  MSI: {
    csm: { path: ["Settings", "Advanced", "BIOS CSM/UEFI Mode"], set: "UEFI" },
    secureBoot: { path: ["Settings", "Security", "Secure Boot", "Secure Boot"], set: "Enabled" },
  },
  Gigabyte: {
    csm: { path: ["Boot", "CSM Support"], set: "Disabled" },
    secureBoot: { path: ["Boot", "Secure Boot", "Secure Boot"], set: "Enabled" },
  },
  ASRock: {
    csm: { path: ["Boot", "CSM"], set: "Disabled" },
    secureBoot: { path: ["Security", "Secure Boot", "Secure Boot"], set: "Enabled" },
  },
};

export const makers = [...new Set(boards.map(({ maker }) => maker))];
export const chips = ["Intel", "AMD"] as const;

export const boardOf = (maker: string, chip: string) => boards.find((board) => board.maker === maker && board.chip === chip)!;
