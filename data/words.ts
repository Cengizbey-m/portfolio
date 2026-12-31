/** The words at the back of the manual. One to three plain sentences each, no word explained with a harder one. */
export type Entry = { id: string; name: string; /** What else people call it. */ also?: string[]; means: string };

export const words: Entry[] = [
  {
    id: "2fa",
    name: "2FA",
    also: ["Two-factor authentication", "MFA", "Two-step login"],
    means: "Two-factor authentication: a second proof after the password, so that a stolen password alone is not enough.",
  },
  {
    id: "anti-cheat",
    name: "Anti-cheat",
    also: ["Anti cheat", "Anticheat", "Vanguard", "RICOCHET"],
    means:
      "The guard that comes with a game and looks for cheats while you play. Some of them work deep inside Windows, in the kernel.",
  },
  {
    id: "attestation",
    name: "Attestation",
    means: "A signed answer to the question how a PC started. The one who asks can check the signature without trusting the PC.",
  },
  {
    id: "bios",
    name: "BIOS",
    also: ["Setup", "UEFI BIOS"],
    means:
      "The menu before Windows, where the switches in this booklet are. On newer PCs its real name is UEFI, but everybody still says BIOS.",
  },
  {
    id: "bitlocker",
    name: "BitLocker",
    also: ["Recovery key", "Device encryption"],
    means:
      "Locks the whole disk, so that nobody who steals the PC can read your files. Newer versions of Windows often switch it on by themselves.",
  },
  {
    id: "boot",
    name: "Boot",
    means:
      "Starting a computer, from the button to the login. Short for bootstrap, after the joke of pulling yourself up by your own boots.",
  },
  {
    id: "bootloader",
    name: "Boot loader",
    means: "The small program that finds Windows on the disk and starts it.",
  },
  {
    id: "bootkit",
    name: "Bootkit",
    means: "A virus that starts before Windows does. From there it can hide from everything that starts later.",
  },
  {
    id: "cache",
    name: "Cache",
    means: "A copy kept close by, so that it doesn’t have to be fetched again. Emptying it helps when the copy has gone stale.",
  },
  {
    id: "certificate",
    name: "Certificate",
    means: "A signed card that says whose key this is. The signature comes from somebody that both sides already trust.",
  },
  {
    id: "cookie",
    name: "Cookie",
    means:
      "A note that a website leaves in your browser to know you again. Good for staying signed in, and for following you around.",
  },
  {
    id: "csm",
    name: "CSM",
    also: ["Compatibility Support Module", "Legacy boot", "Legacy mode"],
    means:
      "The part of a newer board that plays an old BIOS, so that very old systems can start. Secure Boot needs it to be off.",
  },
  {
    id: "dns",
    name: "DNS",
    means: "The phone book of the internet. It turns a name like example.com into the number of a computer.",
  },
  {
    id: "driver",
    name: "Driver",
    means:
      "A small program that lets Windows talk to one piece of hardware. It works deep inside Windows, where a mistake can stop everything.",
  },
  {
    id: "encryption",
    name: "Encryption",
    means: "Making something unreadable for everybody who doesn’t have the key.",
  },
  {
    id: "firmware",
    name: "Firmware",
    means: "The program that lives in the hardware itself. It wakes up first, before there is a Windows.",
  },
  {
    id: "ftpm",
    name: "fTPM",
    means: "AMD’s name for a TPM that lives inside the processor instead of in a chip of its own. The f stands for firmware.",
  },
  {
    id: "gpt",
    name: "GPT and MBR",
    also: ["MBR2GPT", "Partition table"],
    means: "Two ways to note on a disk where its parts begin. MBR is the old one. Secure Boot wants the new one.",
  },
  {
    id: "hash",
    name: "Hash",
    also: ["Fingerprint", "Checksum", "SHA-256"],
    means:
      "The fingerprint of a file or a text. Change one letter, and it is another fingerprint. The text can’t be read out of it.",
  },
  {
    id: "ip",
    name: "IP address",
    means: "The number other computers use to reach yours. At home, everybody usually shares one.",
  },
  {
    id: "kernel",
    name: "Kernel",
    means: "The innermost part of Windows. What runs in there may do everything, and when it falls over, everything stops.",
  },
  {
    id: "mainboard",
    name: "Mainboard",
    also: ["Motherboard", "Baseboard"],
    means: "The big board that everything in a PC is plugged into. Its maker also writes the BIOS, and picks the names in it.",
  },
  {
    id: "packet",
    name: "Packet",
    means: "The internet never sends a whole film. It sends small numbered parcels, and your side puts them back together.",
  },
  {
    id: "passkey",
    name: "Passkey",
    means:
      "A login without a password. Your phone or PC keeps a key and proves that it has it, so there is nothing to type and nothing to steal.",
  },
  {
    id: "phishing",
    name: "Phishing",
    means: "A fake page or message that wants you to type your password into it.",
  },
  {
    id: "ping",
    name: "Ping",
    means: "How long a message takes to reach the server and come back, counted in thousandths of a second.",
  },
  {
    id: "ptt",
    name: "PTT",
    means: "Intel’s name for a TPM that doesn’t need a chip of its own. It is short for Platform Trust Technology.",
  },
  {
    id: "ram",
    name: "RAM",
    means: "The desk your programs work on. Fast, and empty again as soon as the power is gone.",
  },
  {
    id: "secure-boot",
    name: "Secure Boot",
    also: ["SecureBoot", "db", "dbx"],
    means: "A bouncer for the first seconds of your PC. Only programs signed by a name on its list may start.",
  },
  {
    id: "signing",
    name: "Signing",
    also: ["Signature", "Digital signature"],
    means: "Putting a stamp on something with a secret key. Anybody can check the stamp, only the owner of the key can make it.",
  },
  {
    id: "tpm",
    name: "TPM",
    also: ["TPM 2.0", "PCR", "Security processor", "Security chip", "Trusted Platform Module"],
    means: "Trusted Platform Module. A small locked computer inside your PC that keeps keys and never tells.",
  },
  {
    id: "uefi",
    name: "UEFI",
    means: "The newer kind of BIOS. Almost every PC of the last ten years has it, whatever its owner calls it.",
  },
  {
    id: "vpn",
    name: "VPN",
    means:
      "A tunnel to another computer that goes out to the internet for you. Websites see its address, and its owner sees what your internet provider saw before.",
  },
];

export const wordOf = (id: string) => words.find((word) => word.id === id)!;
