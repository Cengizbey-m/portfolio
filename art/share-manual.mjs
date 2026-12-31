// The pictures for links to the manual: npm run share:manual, while the site runs (BASE_URL, or http://localhost:3000).
// The drawings on them are taken from the pages, so they can't fall behind.
import { chromium } from "@playwright/test";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { chapters } from "../data/manual.ts";

const base = process.env.BASE_URL ?? "http://localhost:3000";
const cards = [
  { path: "/manual", file: "manual", art: ".fm-cover", name: "What did I just switch on?", line: "TPM 2.0 and the other switches a game told you to flip", ink: "#79c3e8" },
  ...chapters.map(({ slug, no, name, line }) => ({
    path: `/manual/${slug}`,
    file: `manual-${slug}`,
    art: ".fm-art svg",
    name,
    line,
    by: `The Fine Manual, chapter ${no}`,
    ink: "#fdf6e8",
  })),
];

const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL });
const tab = await browser.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: "reduce" });
for (const { path, file, art, name, line, by = "By Muhammed Cengiz, developer in Toronto", ink } of cards) {
  await tab.goto(base + path);
  await tab.evaluate(() => document.fonts.ready);
  // The styles of the page stay, everything on it goes.
  await tab.locator(art).evaluate((drawing, { name, line, by, ink }) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `<style>
      .card{position:fixed;inset:0;z-index:999;display:grid;grid-template-columns:500px 1fr;background:radial-gradient(circle,rgb(255 255 255 / .22) 26%,transparent calc(26% + 1px)) 0 0/13px 13px,${ink};color:#0f1b2d}
      .card>div{position:relative;display:grid;place-items:center;overflow:hidden}
      .card .fm-cover{width:372px}
      .card>div>svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
      .card section{display:flex;flex-direction:column;justify-content:center;gap:26px;padding:0 60px 0 44px}
      .card section h1{font:900 92px/.92 var(--font-display);font-stretch:78%;text-wrap:balance}
      .card section p{font:700 35px/1.25 var(--font-sans);text-wrap:balance}
      .card small{margin-top:20px;font:700 25px/1.2 var(--font-sans)}
    </style><div></div><section><h1></h1><p></p><small></small></section>`;
    card.querySelector("h1").textContent = name;
    card.querySelector("p").textContent = line;
    card.querySelector("small").textContent = by;
    card.querySelector("div").append(drawing);
    document.querySelector("nextjs-portal")?.remove(); // the sign of the dev server
    document.body.append(card);
  }, { name, line, by, ink });
  const { size } = await sharp(await tab.screenshot())
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(fileURLToPath(new URL(`../public/share/${file}.jpg`, import.meta.url)));
  console.log(file, Math.round(size / 1024), "KB");
}
await browser.close();
