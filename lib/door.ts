/**
 * What the bouncer of Secure Boot does, with real signatures and real fingerprints. A real one checks RSA signatures of
 * whole programs, this one checks ECDSA signatures of short texts. The questions are the same, and so is their order.
 */
import { hex } from "./question.ts";
import { fits, type Booth } from "./seal.ts";

/** Somebody at the door: a file, and the card it shows. */
export type Guest = { file: string; card?: Uint8Array<ArrayBuffer> };

export type Lists = {
  /** Whose cards count. In the firmware this list is called db. */
  trusted: Readonly<Record<string, Booth>>;
  /** Fingerprints of files that stay out, card or no card. This one is called dbx. */
  banned: ReadonlySet<string>;
};

export type Look = { by?: string; banned: boolean; enters: boolean };

/** SHA-256, the first four bytes of it. Enough to tell a handful of guests apart, and it fits on a small tag. */
export async function fingerprint(file: string) {
  return hex(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(file))).slice(0, 4));
}

export async function letIn({ file, card }: Guest, { trusted, banned }: Lists): Promise<Look> {
  let by: string | undefined;
  if (card) for (const [name, booth] of Object.entries(trusted)) if (await fits(booth, file, card)) by = name;
  const out = banned.has(await fingerprint(file));
  return { by, banned: out, enters: !!by && !out };
}
