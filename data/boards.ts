/**
 * Where the switch sits on boards you can buy in a shop. The path is what you walk through in the BIOS, the last step is
 * the switch itself, and "set" is what it has to say in the end. Checked against Riot's TPM guide and the makers' manuals
 * on December 31, 2026. Menus differ from board to board.
 */
export type Board = { maker: string; chip: "Intel" | "AMD"; tpm: readonly string[]; set: string };

/** The key that opens the BIOS while the logo shows. */
export const keys: Readonly<Record<string, string>> = { ASUS: "Del", MSI: "Del", Gigabyte: "Del", ASRock: "F2 or Del" };

export const boards: readonly Board[] = [
  { maker: "ASUS", chip: "Intel", tpm: ["Advanced", "PCH-FW Configuration", "PTT"], set: "Enabled" },
  { maker: "ASUS", chip: "AMD", tpm: ["Advanced", "AMD fTPM Configuration", "AMD fTPM switch"], set: "Enabled" },
  { maker: "MSI", chip: "Intel", tpm: ["Settings", "Security", "Trusted Computing", "TPM Device Selection"], set: "PTT" },
  { maker: "MSI", chip: "AMD", tpm: ["Settings", "Security", "Trusted Computing", "TPM Device Selection"], set: "AMD CPU fTPM" },
  { maker: "Gigabyte", chip: "Intel", tpm: ["Settings", "Miscellaneous", "Intel Platform Trust Technology"], set: "Enabled" },
  { maker: "Gigabyte", chip: "AMD", tpm: ["Settings", "Miscellaneous", "AMD CPU fTPM"], set: "Enabled" },
  { maker: "ASRock", chip: "Intel", tpm: ["Security", "Intel Platform Trust Technology"], set: "Enabled" },
  { maker: "ASRock", chip: "AMD", tpm: ["Advanced", "CPU Configuration", "AMD fTPM Switch"], set: "AMD CPU fTPM" },
];

export const makers = [...new Set(boards.map(({ maker }) => maker))];
export const chips = ["Intel", "AMD"] as const;

export const boardOf = (maker: string, chip: string) => boards.find((board) => board.maker === maker && board.chip === chip)!;
