/** Nine lines and gaps per sign, starting with a line. Three of the nine are wide, which is where the name comes from. */
const SIGNS: Record<string, string> = {
  0: "nnnwwnwnn", 1: "wnnwnnnnw", 2: "nnwwnnnnw", 3: "wnwwnnnnn", 4: "nnnwwnnnw",
  5: "wnnwwnnnn", 6: "nnwwwnnnn", 7: "nnnwnnwnw", 8: "wnnwnnwnn", 9: "nnwwnnwnn",
  A: "wnnnnwnnw", B: "nnwnnwnnw", C: "wnwnnwnnn", D: "nnnnwwnnw", E: "wnnnwwnnn",
  F: "nnwnwwnnn", G: "nnnnnwwnw", H: "wnnnnwwnn", I: "nnwnnwwnn", J: "nnnnwwwnn",
  K: "wnnnnnnww", L: "nnwnnnnww", M: "wnwnnnnwn", N: "nnnnwnnww", O: "wnnnwnnwn",
  P: "nnwnwnnwn", Q: "nnnnnnwww", R: "wnnnnnwwn", S: "nnwnnnwwn", T: "nnnnwnwwn",
  U: "wwnnnnnnw", V: "nwwnnnnnw", W: "wwwnnnnnn", X: "nwnnwnnnw", Y: "wwnnwnnnn",
  Z: "nwwnwnnnn", "-": "nwnnnnwnw", ".": "wwnnnnwnn", " ": "nwwnnnwnn", "*": "nwnnwnwnn",
};

/** A text as Code 39, the barcode that anything can read: one group of "n" and "w" for every sign. */
export function code39(text: string): string {
  return [..."*" + text.toUpperCase() + "*"]
    .map((sign) => {
      if (!SIGNS[sign]) throw new Error(`Code 39 has no "${sign}"`);
      return SIGNS[sign];
    })
    .join(" ");
}

/** The same as an SVG path, one unit per narrow line. Returns the width it needs. */
export function barcode(text: string, height: number) {
  let x = 0;
  let path = "";
  for (const sign of code39(text).split(" ")) {
    [...sign].forEach((kind, i) => {
      const width = kind === "w" ? 2.5 : 1;
      if (i % 2 === 0) path += `M${x} 0h${width}v${height}h-${width}z`;
      x += width;
    });
    x += 1; // the gap between two signs
  }
  return { path, width: x - 1 };
}
