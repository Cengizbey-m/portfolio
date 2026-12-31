/**
 * What a game server asks a TPM, played inside one page: a number that was never used before goes in, and a stamped
 * paper with that number and the colour of the bucket comes back. The real thing is called a quote (TPM2_Quote).
 */
import { fits, stamp, type Booth } from "./seal.ts";

export type Answer = { number: string; colour: string; seal: Uint8Array<ArrayBuffer> };

export type Expected = {
  /** The number that was sent tonight. */
  number: string;
  /** The colour a PC has after a clean start. */
  colour: string;
  /** Names of booths that were thrown out before. */
  thrownOut: readonly string[];
};

export const hex = (bytes: Uint8Array) => Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0").toUpperCase()).join(" ");

export const newNumber = () => hex(crypto.getRandomValues(new Uint8Array(3)));

const paper = ({ number, colour }: Pick<Answer, "number" | "colour">) => `${number} / ${colour}`;

export const reply = async (booth: Booth, number: string, colour: string): Promise<Answer> => ({
  number,
  colour,
  seal: await stamp(booth, paper({ number, colour })),
});

/** The public half of the key, shortened to three bytes. It stays the same for as long as the booth does. */
export async function nameOf({ publicKey }: Booth) {
  const key = await crypto.subtle.exportKey("raw", publicKey);
  return hex(new Uint8Array(await crypto.subtle.digest("SHA-256", key)).slice(0, 3));
}

export async function judge(booth: Booth, answer: Answer, expected: Expected) {
  return {
    stamp: await fits(booth, paper(answer), answer.seal),
    known: expected.thrownOut.includes(await nameOf(booth)),
    number: answer.number === expected.number,
    colour: answer.colour === expected.colour,
  };
}

export type Verdict = Awaited<ReturnType<typeof judge>>;
