/** The words at the back of the manual. One to three plain sentences each, no word explained with a harder one. */
export type Entry = { id: string; name: string; means: string };

export const words: Entry[] = [
  {
    id: "2fa",
    name: "2FA",
    means: "Two-factor authentication: a second proof after the password, so that a stolen password alone is not enough.",
  },
  {
    id: "attention",
    name: "Attention",
    means: "How a language model looks back at the words before and decides which of them matter right now.",
  },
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
    means:
      "Locks the whole disk, so that a stolen PC is only a stolen PC. Newer versions of Windows often switch it on by themselves.",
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
    means: "A copy kept close by, so that it doesn't have to be fetched again. Emptying it helps when the copy has gone stale.",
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
    means: "Making something unreadable for everybody who doesn't have the key.",
  },
  {
    id: "firmware",
    name: "Firmware",
    means: "The program that lives in the hardware itself. It wakes up first, before there is a Windows.",
  },
  {
    id: "ftpm",
    name: "fTPM",
    means: "AMD's name for a TPM that lives inside the processor instead of in a chip of its own.",
  },
  {
    id: "gpt",
    name: "GPT and MBR",
    means: "Two ways to note on a disk where its parts begin. MBR is the old one. Secure Boot wants the new one.",
  },
  {
    id: "hash",
    name: "Hash",
    means:
      "The fingerprint of a file or a text. Change one letter, and it is another fingerprint. The text can't be read out of it.",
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
    id: "model",
    name: "Language model",
    means: "A program that has learned from a mountain of text which piece of a word usually comes next.",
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
    means: "How long a message needs to the server and back, counted in thousandths of a second.",
  },
  {
    id: "ptt",
    name: "PTT",
    means: "Intel's name for a TPM that is built into its processors: Platform Trust Technology.",
  },
  {
    id: "ram",
    name: "RAM",
    means: "The desk your programs work on. Fast, and empty again as soon as the power is gone.",
  },
  {
    id: "secure-boot",
    name: "Secure Boot",
    means: "A guest list for the first seconds of your PC. Only programs with a stamp that is on the list may start.",
  },
  {
    id: "signing",
    name: "Signing",
    means: "Putting a stamp on something with a secret key. Anybody can check the stamp, only the owner of the key can make it.",
  },
  {
    id: "temperature",
    name: "Temperature",
    means: "A dial on a language model. Turned down, it always takes the most likely piece. Turned up, it starts to gamble.",
  },
  {
    id: "token",
    name: "Token",
    means: "The pieces a language model reads and writes. Often a whole word, sometimes only a few letters.",
  },
  {
    id: "tpm",
    name: "TPM",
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
