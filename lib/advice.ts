/** The two lines of msinfo32, and what they mean for somebody who wants to switch Secure Boot on. */
export const modes = ["UEFI", "Legacy"] as const;
export const states = ["On", "Off", "Unsupported"] as const;

export type Mode = (typeof modes)[number];
export type SecureBoot = (typeof states)[number];

export function adviceFor(mode: Mode, state: SecureBoot): { light: "red" | "amber" | "green"; says: string } {
  if (mode === "Legacy")
    return {
      light: "red",
      says:
        state === "On"
          ? "These two can’t both be true, because Secure Boot only works with UEFI. Have another look."
          : "Stop. Steps 2 and 3 come first. With the switch flipped now, Windows wouldn’t start.",
    };
  if (state === "On")
    return {
      light: "green",
      says: "It is on already. If the game still complains, it probably wants the other switch, the one from chapter 1.",
    };
  return {
    light: "amber",
    says:
      state === "Off"
        ? "Good news, only the switch is missing. Have the long key from step 2 ready and keep step 4 in mind, then turn the page."
        : "Windows can’t see Secure Boot yet. Often CSM is in the way, so have the long key ready and try the next page first. If that doesn’t help, look for a newer BIOS on the website of the board maker.",
  };
}
