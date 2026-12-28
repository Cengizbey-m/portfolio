// Draws Toronto as flat print layers. Coordinates: 1600 x 420, ground at y = 420.
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const box = (x, w, h) => `M${x} 420V${420 - h}h${w}V420z`;
// far row: soft, no windows
let far = '';
for (let x = -10; x < 1620; ) { const w = 26 + Math.floor(rnd() * 44), h = 60 + Math.floor(rnd() * 110) * (x > 420 && x < 1200 ? 1.35 : 0.8); far += box(x, w + 1, Math.round(h)); x += w; }
// near row, the downtown towers by hand: [x, width, height, kind]
const near = [
  [-10, 74, 92], [64, 46, 132], [110, 62, 104], [172, 40, 168], [212, 56, 120], [268, 34, 150],
  [470, 58, 178], [528, 40, 236, 'step'], [568, 66, 206], [634, 48, 292, 'slab'], [684, 60, 250, 'notch'], [744, 38, 196],
  [782, 70, 318, 'fcp'], [852, 44, 232], [896, 62, 276, 'scotia'], [958, 50, 210], [1008, 56, 252, 'crown'], [1064, 40, 176],
  [1104, 58, 214, 'curve'], [1162, 66, 142], [1228, 44, 188], [1272, 74, 112], [1346, 42, 158], [1388, 60, 96], [1448, 48, 138], [1496, 70, 90], [1566, 50, 122],
];
let front = '', windows = []; const lit = [];
for (const [x, w, h, kind] of near) {
  const y = 420 - h;
  if (kind === 'step') front += `M${x} 420V${y + 26}h8V${y}h${w - 16}V${y + 26}h8V420z`;
  else if (kind === 'notch') front += `M${x} 420V${y + 18}L${x + 14} ${y}H${x + w - 14}L${x + w} ${y + 18}V420z`;
  else if (kind === 'fcp') front += `M${x} 420V${y + 10}h6V${y}h${w - 12}v10h6V420zM${x + 18} ${y}v-26h3v26zM${x + w - 24} ${y}v-34h3v34z`;
  else if (kind === 'scotia') front += `M${x} 420V${y + 34}L${x + w * 0.42} ${y}V${y + 22}L${x + w} ${y + 2}V420z`;
  else if (kind === 'crown') front += `M${x} 420V${y + 28}h10V${y + 14}h10V${y}h${w - 40}v14h10v14h10V420z`;
  else if (kind === 'curve') front += `M${x} 420V${y + 40}Q${x + 6} ${y} ${x + w} ${y - 14}V420z`;
  else front += box(x, w, h);
  const cols = Math.floor((w - 12) / 9), gap = (w - cols * 9 + 4) / 2;
  for (let r = 0; r < Math.floor((h - 46) / 13); r++) for (let c = 0; c < cols; c++) {
    const p = rnd(); if (p < 0.24) { const wx = Math.round(x + gap + c * 9), wy = Math.round(y + 42 + r * 13); if (p < 0.012) lit.push([wx, wy]); else windows.push([wx, wy]); }
  }
}
// the dome beside the tower
front += 'M292 420V372Q300 330 372 326Q446 330 456 372V420z';
// CN Tower: legs, shaft, main pod, sky pod, mast
const cx = 412, tower = `M${cx - 17} 420L${cx - 6} 250L${cx - 4.6} 118H${cx + 4.6}L${cx + 6} 250L${cx + 17} 420z` +
  `M${cx - 9} 124L${cx - 24} 108Q${cx - 27} 100 ${cx - 20} 96L${cx - 12} 90H${cx + 12}L${cx + 20} 96Q${cx + 27} 100 ${cx + 24} 108L${cx + 9} 124z` +
  `M${cx - 5} 90V46H${cx + 5}V90zM${cx - 8} 50Q${cx - 9} 42 ${cx - 5} 40H${cx + 5}Q${cx + 9} 42 ${cx + 8} 50z` + `M${cx - 2.4} 40L${cx - 0.9} -46H${cx + 0.9}L${cx + 2.4} 40z`;
const win = windows.map(([x, y]) => `M${x} ${y}h4v6h-4z`).join('');
import { writeFileSync } from 'fs';
writeFileSync('skyline.json', JSON.stringify({ far, front, tower, win, lit }));
console.log('far', far.length, 'front', front.length, 'windows', windows.length, win.length, 'lit', lit.length);
