/** What people say about the TPM, and the stamp each sentence earns. Sources: data/manual.ts, chapter 1. */
export const CLAIMS = [
  {
    says: "It reads my files.",
    stamp: "No",
    why: "It has no way to look at them. It only answers when a program on your PC asks it for something.",
  },
  {
    says: "It stops cheaters.",
    stamp: "Some",
    why: "A cheat that starts before Windows is hard to hide now, and so is coming back after a ban. The rest is up to the anti-cheat.",
  },
  {
    says: "It slows my games.",
    stamp: "It did",
    why: "Some Ryzen PCs stuttered because of it, until BIOS updates in the summer of 2022 repaired that.",
  },
  {
    says: "It knows who I am.",
    stamp: "No, but",
    why: "It has never heard your name. But a game can tell by it that this is the same PC as last week.",
  },
  {
    says: "I have to buy one.",
    stamp: "Rarely",
    why: "Most PCs of the last five years have one already, and every PC that came with Windows 11 does. It may just be off.",
  },
  {
    says: "Clearing it is fine.",
    stamp: "Ouch",
    why: "It throws every key away. Your PIN stops working, and a locked disk asks for the long key.",
  },
] as const;
