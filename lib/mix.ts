/**
 * How a TPM remembers what a PC started, in a few lines. The chip never stores a list. It keeps one value, and every
 * program that starts is hashed into it: new = SHA-256(old, SHA-256(program)). TPM people call this "extending a PCR".
 */

const sha256 = async (bytes: Uint8Array<ArrayBuffer>) => new Uint8Array(await crypto.subtle.digest("SHA-256", bytes));

/** The value after each program, in the order they start. */
export async function startUp(programs: readonly string[]) {
  const values: Uint8Array[] = [];
  let value = new Uint8Array(32);
  for (const program of programs) {
    const both = new Uint8Array(64);
    both.set(value);
    both.set(await sha256(new TextEncoder().encode(program)), 32);
    value = await sha256(both);
    values.push(value);
  }
  return values;
}

/** A paint for a value: any hue, but never so pale or so dark that two of them look alike on the page. */
export function colourOf([a, b, c, d]: Uint8Array) {
  const lightness = 0.5 + (c / 255) * 0.32;
  const strength = 0.09 + (d / 255) * 0.09;
  return `oklch(${lightness.toFixed(3)} ${strength.toFixed(3)} ${((a * 256 + b) % 360).toFixed(0)})`;
}
