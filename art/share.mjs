// The pictures other programs show: node art/share.mjs
//  - a card for the site and one for every box, for links sent by mail, on LinkedIn or in a chat;
//  - the small sign in the browser tab, and the same one for the home screen of a phone.
import { chromium } from "@playwright/test";
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import skyline from "../components/title/skyline.json" with { type: "json" };
import { projects } from "../data/projects.ts";
import { C } from "./press.mjs";

const at = (path) => fileURLToPath(new URL(`../${path}`, import.meta.url));
const data = (path, type) => `data:${type};base64,${readFileSync(at(path)).toString("base64")}`;

const style = `
@font-face{font-family:Anybody;src:url(${data("art/fonts/anybody.woff2", "font/woff2")});font-weight:100 900;font-stretch:50% 150%}
@font-face{font-family:Albert;src:url(${data("components/resume/fonts/albert-700.woff2", "font/woff2")});font-weight:700}
*{box-sizing:border-box;margin:0}
body{position:relative;overflow:hidden;width:1200px;height:630px;font:700 30px/1.3 Albert}
h1{font-family:Anybody;font-weight:900;line-height:.88;text-transform:uppercase}
.dots{position:absolute;inset:30% 0 0;mask:linear-gradient(transparent,#000)}
.by{position:absolute;bottom:46px}
`;

function home() {
  return `<style>${style}
body{background:${C.navy};color:${C.paper}}
.dots{background:radial-gradient(circle,#1f3d5a 38%,transparent calc(38% + 1px)) 0 0/14px 14px}
.disc{position:absolute;left:668px;top:52px;width:500px;height:500px;border-radius:50%;background:#f3e2bd}
svg{position:absolute;left:-60px;bottom:0;width:1330px;height:349px;overflow:visible}
img{position:absolute;right:-34px;bottom:-150px;height:730px}
h1{position:absolute;left:60px;top:104px;font-size:122px;text-shadow:6px 6px 0 ${C.tomato}}
h1 span{display:block;width:max-content}
.by{left:62px;top:352px;bottom:auto;font-size:39px}
</style>
<div class="dots"></div><div class="disc"></div>
<svg viewBox="0 0 1600 420"><path fill="#1d3853" d="${skyline.far}"/><path fill="${C.ink}" d="${skyline.tower + skyline.front}"/><path fill="${C.marigold}" d="${skyline.lights}"/></svg>
<img src="${data("public/art/portrait-1273.webp", "image/webp")}">
<h1><span style="font-stretch:78%">Muhammed</span><span style="font-stretch:134%">Cengiz</span></h1>
<p class="by">Full-stack developer in Toronto</p>`;
}

function box({ slug, name, no, claim, colours: { ground, type, accent } }) {
  return `<style>${style}
body{background:${ground};color:${type}}
.dots{background:radial-gradient(circle,color-mix(in srgb,${type} 20%,${ground}) 38%,transparent calc(38% + 1px)) 0 0/14px 14px}
.box{position:absolute;left:84px;top:44px;width:361px;height:542px;transform-style:preserve-3d;transform:perspective(1700px) rotateY(24deg)}
.box img{position:absolute;inset:0;width:100%;height:100%}
.box p{position:absolute;top:0;left:0;width:50px;height:100%;display:flex;flex-direction:column;align-items:center;gap:14px;padding:14px 0;transform:translateX(-100%) rotateY(-90deg);transform-origin:100% 50%;background:color-mix(in srgb,${ground} 80%,#000);border:solid #d9cfbc;border-width:6px 0 6px 4px;font:900 27px/1 Anybody}
.box p span{writing-mode:vertical-rl;text-transform:uppercase;white-space:nowrap}
.words{position:absolute;left:536px;right:52px;top:0;bottom:96px;display:flex;flex-direction:column;justify-content:center;gap:26px}
h1{font-size:112px;white-space:nowrap;width:max-content}
.claim{max-width:560px;font-size:39px;line-height:1.22;text-wrap:balance}
.by{left:536px;color:${accent}}
</style>
<div class="dots"></div>
<div class="box"><img src="${data(`public/covers/${slug}-960.webp`, "image/webp")}"><p>${no}<span>${name}</span></p></div>
<div class="words"><h1>${name}</h1><p class="claim">${claim}</p></div>
<p class="by">Muhammed Cengiz, full-stack developer</p>`;
}

/** The name of a box as wide as there is room: first by the width of the letters, then by their size. */
function fit() {
  const name = document.querySelector(".words h1");
  if (!name) return;
  const room = name.parentElement.clientWidth;
  let low = 60, high = 130;
  for (let i = 0; i < 12; i++) {
    const middle = (low + high) / 2;
    name.style.fontStretch = `${middle}%`;
    if (name.offsetWidth > room) high = middle;
    else low = middle;
  }
  name.style.fontStretch = `${low}%`;
  for (let size = 112; name.offsetWidth > room; size -= 2) name.style.fontSize = `${size}px`;
}

const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL });
const tab = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const [file, html] of [["app/opengraph-image.jpg", home()], ...projects.map((p) => [`public/share/${p.slug}.jpg`, box(p)])]) {
  await tab.setContent(`<!doctype html><meta charset="utf-8">${html}`);
  await tab.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].map((image) => image.decode())]));
  await tab.evaluate(fit);
  const { size } = await sharp(await tab.screenshot()).jpeg({ quality: 84, mozjpeg: true }).toFile(at(file));
  console.log(file, Math.round(size / 1024), "KB");
}
await browser.close();
writeFileSync(at("app/opengraph-image.alt.txt"), "Muhammed Cengiz, full-stack developer in Toronto: an ink portrait in front of the skyline at night.");

// The CN Tower in front of the sun, in three inks.
const sign = (radius) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="${radius}" fill="${C.tomato}"/><circle cx="32" cy="29" r="24" fill="${C.marigold}"/><path fill="${C.ink}" d="M24 64L28.6 40L29.4 27H34.6L35.4 40L40 64H34.6L32 46L29.4 64zM21 25.5Q19.5 20.5 24 19L27 16H37L40 19Q44.5 20.5 43 25.5L38 29H26zM30.3 17V9.5L31.3 1.5H32.7L33.7 9.5V17z"/></svg>`;
const png = (size, radius) => sharp(Buffer.from(sign(radius)), { density: 72 * (size / 16) }).resize(size, size).png().toBuffer();

writeFileSync(at("app/icon.svg"), sign(9) + "\n");
writeFileSync(at("app/apple-icon.png"), await png(180, 0)); // a phone rounds the corners itself
writeFileSync(at("app/favicon.ico"), ico(await Promise.all([16, 32, 48].map(async (size) => ({ size, image: await png(size, 9) })))));

/** An .ico file is a table of contents with ordinary PNG pictures behind it. */
function ico(entries) {
  const head = Buffer.alloc(6 + 16 * entries.length);
  head.writeUInt16LE(1, 2);
  head.writeUInt16LE(entries.length, 4);
  let offset = head.length;
  entries.forEach(({ size, image }, i) => {
    const row = 6 + 16 * i;
    head.writeUInt8(size, row);
    head.writeUInt8(size, row + 1);
    head.writeUInt16LE(1, row + 4);
    head.writeUInt16LE(32, row + 6);
    head.writeUInt32LE(image.length, row + 8);
    head.writeUInt32LE(offset, row + 12);
    offset += image.length;
  });
  return Buffer.concat([head, ...entries.map(({ image }) => image)]);
}
