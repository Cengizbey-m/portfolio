import { colourOf, startUp } from "@/lib/mix";

/** What starts, and what could stand in its place. */
export const TINS = [
  { real: "Firmware", other: "New firmware" },
  { real: "Loader", other: "A cheat's loader" },
  { real: "Windows", other: "Old Windows" },
  { real: "Drivers", other: "Odd driver" },
  { real: "Anti-cheat", other: "No anti-cheat" },
] as const;

export type Mixed = {
  /** The colour of each tin by itself. */
  own: string[];
  /** The colour in the bucket after each tin. */
  after: string[];
  /** The first bytes of the last value, the way a TPM tool would print them. */
  name: string;
};

export async function mix(swapped: readonly boolean[]): Promise<Mixed> {
  const programs = TINS.map(({ real, other }, i) => (swapped[i] ? other : real));
  const values = await startUp(programs);
  const own = await Promise.all(programs.map(async (program) => colourOf((await startUp([program]))[0])));
  const name = Array.from(values.at(-1)!.slice(0, 3), (byte) => byte.toString(16).padStart(2, "0").toUpperCase()).join(" ");
  return { own, after: values.map(colourOf), name };
}
