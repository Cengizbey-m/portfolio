// Prints the boxes: node art/print.mjs [name ...]
// Every cover is a drawing in code (art/covers). Chrome sets the type and the
// texture once, sharp packs the result, and the site only ever serves pictures.
import { chromium } from "@playwright/test";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { page } from "./press.mjs";

const here = new URL(".", import.meta.url);
const font = "data:font/woff2;base64," + readFileSync(new URL("fonts/anybody.woff2", here)).toString("base64");
const wanted = process.argv.slice(2);
const names = readdirSync(new URL("covers", here)).map((f) => f.replace(".mjs", "")).filter((n) => !wanted.length || wanted.includes(n));

const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL });
const tab = await browser.newPage({ viewport: { width: 600, height: 900 }, deviceScaleFactor: 2 });
tab.on("console", (m) => console.log(" ", m.text().slice(0, 200)));
tab.on("pageerror", (e) => { throw e; });

for (const name of names) {
  const { default: cover } = await import(`./covers/${name}.mjs`);
  let png, inner = "";
  // "This site" shows itself on its own screen, so it is printed more than once.
  for (let i = 0; i < (cover.depth ?? 1); i++) {
    await tab.setContent(page(cover, font, inner));
    await tab.waitForSelector("body[data-done]");
    png = await tab.screenshot({ type: "png" });
    inner = "data:image/png;base64," + png.toString("base64");
  }
  const sizes = [];
  for (const width of [320, 640, 960]) {
    const file = new URL(`../public/covers/${cover.slug}-${width}.webp`, here);
    await sharp(png).resize(width).webp({ quality: 80, effort: 6 }).toFile(fileURLToPath(file));
    sizes.push(Math.round(statSync(file).size / 1024) + " KB");
  }
  console.log(cover.slug, sizes.join(", "));
}
await browser.close();
