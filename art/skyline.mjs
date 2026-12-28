// Toronto as flat print layers, for the title screen: node art/skyline.mjs
// Drawn on 1600 x 420 with the ground at y = 420. The left side stays low because the menu stands in front of
// it, and the CN Tower stands where the edge of the moon is.
import { writeFileSync } from "node:fs";

let seed = 7;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const block = (x, w, h) => `M${x} 420V${420 - h}h${w}V420z`;

// The far row is only a tone, without windows.
let far = "";
for (let x = -10; x < 1620; ) {
  const w = 26 + Math.floor(rnd() * 44);
  const near = x > 560 && x < 1250 ? 1.35 : 0.62;
  far += block(x, w + 1, Math.round((60 + Math.floor(rnd() * 110)) * near));
  x += w;
}

// The near row by hand: x, width, height and the shape of the roof.
const towers = [
  [-10, 66, 62], [56, 48, 84], [104, 62, 58], [166, 40, 96], [206, 70, 66], [276, 46, 88], [322, 64, 60], [386, 44, 92], [430, 58, 72], [488, 42, 104],
  [530, 52, 128], [582, 40, 172, "step"], [622, 60, 146], [682, 44, 236, "step"], [726, 48, 292, "slab"], [774, 58, 206, "notch"], [832, 40, 164],
  [918, 58, 142], [976, 66, 190, "curve"], [1042, 70, 318, "bank"], [1112, 44, 232], [1156, 62, 276, "peak"], [1218, 50, 210], [1268, 56, 252, "crown"],
  [1324, 40, 176], [1364, 66, 142], [1430, 44, 188], [1474, 74, 112], [1548, 62, 158],
];
let front = "";
const windows = [];
const lit = []; // these go on and off
for (const [x, w, h, roof] of towers) {
  const y = 420 - h;
  if (roof === "step") front += `M${x} 420V${y + 26}h8V${y}h${w - 16}V${y + 26}h8V420z`;
  else if (roof === "notch") front += `M${x} 420V${y + 18}L${x + 14} ${y}H${x + w - 14}L${x + w} ${y + 18}V420z`;
  else if (roof === "bank") front += `M${x} 420V${y + 10}h6V${y}h${w - 12}v10h6V420zM${x + 18} ${y}v-26h3v26zM${x + w - 24} ${y}v-34h3v34z`;
  else if (roof === "peak") front += `M${x} 420V${y + 34}L${x + w * 0.42} ${y}V${y + 22}L${x + w} ${y + 2}V420z`;
  else if (roof === "crown") front += `M${x} 420V${y + 28}h10V${y + 14}h10V${y}h${w - 40}v14h10v14h10V420z`;
  else if (roof === "curve") front += `M${x} 420V${y + 40}Q${x + 6} ${y} ${x + w} ${y - 14}V420z`;
  else front += block(x, w, h);
  const columns = Math.floor((w - 12) / 9);
  const margin = (w - columns * 9 + 4) / 2;
  for (let row = 0; row < Math.floor((h - 32) / 13); row++) {
    for (let column = 0; column < columns; column++) {
      const p = rnd();
      if (p < 0.24) (p < 0.02 ? lit : windows).push([Math.round(x + margin + column * 9), Math.round(y + (h > 120 ? 42 : 18) + row * 13)]);
    }
  }
}

// The CN Tower: legs, shaft, main pod, sky pod, mast.
const at = 900;
const tower =
  `M${at - 17} 420L${at - 6} 250L${at - 4.6} 118H${at + 4.6}L${at + 6} 250L${at + 17} 420z` +
  `M${at - 9} 124L${at - 24} 108Q${at - 27} 100 ${at - 20} 96L${at - 12} 90H${at + 12}L${at + 20} 96Q${at + 27} 100 ${at + 24} 108L${at + 9} 124z` +
  `M${at - 5} 90V46H${at + 5}V90zM${at - 8} 50Q${at - 9} 42 ${at - 5} 40H${at + 5}Q${at + 9} 42 ${at + 8} 50z` +
  `M${at - 2.4} 40L${at - 0.9} -46H${at + 0.9}L${at + 2.4} 40z`;

const lights = windows.filter(([, y]) => y < 408).map(([x, y]) => `M${x} ${y}h4v6h-4z`).join("");
const file = new URL("../components/title/skyline.json", import.meta.url);
writeFileSync(file, JSON.stringify({ far, tower, front, lights, lit: lit.filter(([, y]) => y < 408) }) + "\n");
console.log(windows.length, "windows,", lit.length, "of them change");
