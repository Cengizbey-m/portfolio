// Prints the two halftone screens of the manual: node art/manual.mjs
// They are used as CSS masks (components/manual/manual.css), so one file serves every ink.
import { writeFileSync } from "node:fs";

const dot = (x, y, r) => `M${(x - r).toFixed(2)} ${y.toFixed(1)}a${r.toFixed(2)} ${r.toFixed(2)} 0 1 0 ${(2 * r).toFixed(2)} 0a${r.toFixed(2)} ${r.toFixed(2)} 0 1 0 ${(-2 * r).toFixed(2)} 0`;
const file = (name, w, h, d) =>
  writeFileSync(`public/manual/${name}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><path d="${d}"/></svg>\n`);

// A shadow that rises from the bottom of a plate. Repeats sideways.
{
  const step = 12, row = 10.4, rows = 40;
  let d = "";
  for (let i = 0; i < rows; i++) {
    const r = 6.4 * Math.sqrt(i / rows) * (i / rows) ** 0.35, y = (i + 0.5) * row;
    if (r > 0.5) for (const x of i % 2 ? [0, step] : [step / 2]) d += dot(x, y, r);
  }
  file("rise", step, rows * row, d);
}

// The shadow in the fold between two pages, wide on the page with the words and narrow on the plate. Repeats downwards.
for (const [name, columns] of [["fold", 11], ["crease", 6]]) {
  const step = 7, w = step * columns;
  let d = "";
  for (let i = 0; i < columns; i++) {
    const r = 3 * (i / (columns - 1)) ** 1.5;
    if (r > 0.35) for (const y of i % 2 ? [0, step] : [step / 2]) d += dot(i * step + step / 2, y, r);
  }
  file(name, w, step, d);
}
