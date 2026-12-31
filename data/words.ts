/** The words at the back of the manual. One to three plain sentences each, no word explained with a harder one. */
export type Entry = { id: string; name: string; means: string };

export const words: Entry[] = [
  {
    id: "attestation",
    name: "Attestation",
    means: "A signed answer to the question how a PC started. The one who asks can check the signature without trusting the PC.",
  },
  {
    id: "bios",
    name: "BIOS",
    means:
      "The menu before Windows, where the switches in this booklet are. On newer PCs its real name is UEFI, but everybody still says BIOS.",
  },
  {
    id: "bitlocker",
    name: "BitLocker",
    means: "Locks the whole disk, so that a stolen PC is only a stolen PC. Newer versions of Windows often switch it on by themselves.",
  },
  {
    id: "driver",
    name: "Driver",
    means: "A small program that lets Windows talk to one piece of hardware. It works deep inside Windows, where a mistake can stop everything.",
  },
  {
    id: "firmware",
    name: "Firmware",
    means: "The program that lives in the hardware itself. It wakes up first, before there is a Windows.",
  },
  {
    id: "signing",
    name: "Signing",
    means: "Putting a stamp on something with a secret key. Anybody can check the stamp, only the owner of the key can make it.",
  },
];

export const wordOf = (id: string) => words.find((word) => word.id === id)!;
