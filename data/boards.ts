/** A switch in the BIOS: the way through the menus, with the switch itself at the end, and what it has to say. */
export type Switch = { path: readonly string[]; set: string; /** The board shows a notice after the change. */ notice?: boolean };

export type Board = {
  maker: string;
  chip: "Intel" | "AMD";
  tpm: Switch;
  /** What the signpost says where nobody can know the exact way. */
  signs?: readonly string[];
};

/** Laptops and PCs that come ready-made. Every one of them has its own menu. */
export const another = "Another PC";

/** The key that opens the BIOS while the logo shows. */
export const keys: Readonly<Record<string, string>> = {
  ASUS: "Del",
  MSI: "Del",
  Gigabyte: "Del",
  ASRock: "F2 or Del",
  [another]: "F2 or Del",
};

/**
 * Where the TPM sits on boards you can buy in a shop. From Riot's TPM guide and, for ASUS, from their own page. The names
 * for all other PCs are the ones Microsoft lists. Read on December 31, 2026. Menus differ from board to board.
 */
export const boards: readonly Board[] = [
  { maker: "ASUS", chip: "Intel", tpm: { path: ["Advanced", "PCH-FW Configuration", "PTT"], set: "Enabled", notice: true } },
  {
    maker: "ASUS",
    chip: "AMD",
    tpm: { path: ["Advanced", "AMD fTPM Configuration", "TPM Device Selection"], set: "Firmware TPM" },
  },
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
  {
    maker: another,
    chip: "Intel",
    tpm: { path: ["Security", "Intel PTT"], set: "Enabled" },
    signs: ["Security, Advanced or Trusted Computing", "Intel PTT or Security Device", "Enabled"],
  },
  {
    maker: another,
    chip: "AMD",
    tpm: { path: ["Security", "AMD fTPM switch"], set: "Enabled" },
    signs: ["Security, Advanced or Trusted Computing", "AMD fTPM switch or Security Device", "Enabled"],
  },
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
  [another]: {
    csm: { path: ["Boot", "Legacy Support"], set: "Disabled" },
    secureBoot: { path: ["Security", "Secure Boot"], set: "Enabled" },
  },
};

export const makers = [...new Set(boards.map(({ maker }) => maker))];
export const chips = ["Intel", "AMD"] as const;

export const boardOf = (maker: string, chip: string) => boards.find((board) => board.maker === maker && board.chip === chip)!;
