/** What people say about the TPM, and the stamp each sentence earns. Sources: data/manual.ts, chapter 1. */
export const CLAIMS = [
  {
    says: "It reads my files.",
    stamp: "No",
    why: "It can't look at anything. It waits, and answers when a program on your PC asks it.",
  },
  {
    says: "It stops cheaters.",
    stamp: "Some",
    why: "It makes two things hard: loading a cheat before Windows, and coming back after a ban.",
  },
  {
    says: "It slows my games.",
    stamp: "It did",
    why: "Some Ryzen PCs stuttered because of it. BIOS updates from the summer of 2022 repaired that.",
  },
  {
    says: "It knows who I am.",
    stamp: "No, but",
    why: "Your name means nothing to it. It can prove that this is the same PC as last week.",
  },
  {
    says: "I have to buy one.",
    stamp: "Rarely",
    why: "It is built into every Ryzen, and into Intel processors since the 8th generation. It may just be off.",
  },
  {
    says: "Clearing it is fine.",
    stamp: "Ouch",
    why: "Clearing throws its keys away. Your PIN is gone, and a locked disk asks for the long key.",
  },
] as const;
