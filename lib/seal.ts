/**
 * The clerk in the booth, played by the browser. The key is made on the spot, and "extractable: false" means that no
 * code can read it afterwards, this page included. A TPM makes the same promise with a chip instead of a browser.
 */

const KIND = { name: "ECDSA", namedCurve: "P-256" } as const;
const HOW = { name: "ECDSA", hash: "SHA-256" } as const;

export type Booth = CryptoKeyPair;

export const openBooth = (): Promise<Booth> => crypto.subtle.generateKey(KIND, false, ["sign", "verify"]);

const bytesOf = (text: string) => new TextEncoder().encode(text);

export const stamp = async ({ privateKey }: Booth, text: string) =>
  new Uint8Array(await crypto.subtle.sign(HOW, privateKey, bytesOf(text)));

export const fits = ({ publicKey }: Booth, text: string, seal: Uint8Array<ArrayBuffer>) =>
  crypto.subtle.verify(HOW, publicKey, seal, bytesOf(text));

/** Asks for the key itself, which has to fail. Returns what the browser says. */
export async function askForKey({ privateKey }: Booth) {
  try {
    await crypto.subtle.exportKey("pkcs8", privateKey);
  } catch (error) {
    return { name: (error as DOMException).name, message: (error as DOMException).message };
  }
  throw new Error("The key came out. It never should.");
}

/** A rosette with one petal for every two bytes of the stamp, so no two stamps look the same. */
export function sealPath(seal: Uint8Array, radius: number) {
  const petals = seal.length / 2;
  const at = (petal: number) => {
    const size = (seal[petal] ^ seal[petal + petals]) / 255;
    const reach = radius * (petal % 2 ? 0.5 + 0.22 * size : 0.72 + 0.28 * size);
    const angle = (petal / petals) * 2 * Math.PI;
    return [reach * Math.sin(angle), -reach * Math.cos(angle)];
  };
  const between = (petal: number) => {
    const [[x, y], [u, v]] = [at(petal % petals), at((petal + 1) % petals)];
    return `${((x + u) / 2).toFixed(1)} ${((y + v) / 2).toFixed(1)}`;
  };
  const petal = (i: number) => {
    const [x, y] = at(i % petals);
    return `Q${x.toFixed(1)} ${y.toFixed(1)} ${between(i)}`;
  };
  return `M${between(0)}${Array.from({ length: petals }, (_, i) => petal(i + 1)).join("")}Z`;
}

/** The same paper with its first letter changed. A paper without letters gets one. */
export function nudge(text: string) {
  const round: Record<string, string> = { z: "a", Z: "A", 9: "0" };
  const next = (first: string) =>
    /[a-z0-9]/i.test(first) ? (round[first] ?? String.fromCharCode(first.charCodeAt(0) + 1)) : "a";
  return text.trim() ? text.replace(/\S/u, next) : "a";
}
