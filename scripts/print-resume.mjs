// Prints /resume to public/resume.pdf: npm run resume, while the site runs (BASE_URL, or http://localhost:3000).
//
// It refuses a second page and a half-empty one. It also writes down a fingerprint of the words, so a test can tell
// when the resume was changed and nobody printed it again.
import { chromium } from "@playwright/test";
import { createHash } from "node:crypto";
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const base = process.env.BASE_URL ?? "http://localhost:3000";
const here = (path) => fileURLToPath(new URL(`../${path}`, import.meta.url));

const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL });
// As wide as the paper between its margins, so that a height on the screen is a height on paper.
const tab = await browser.newPage({ viewport: { width: Math.round(7.3 * 96), height: 1056 } });
await tab.goto(`${base}/resume`);
await tab.emulateMedia({ media: "print" });
await tab.evaluate(() => document.fonts.ready);
const { height, words } = await tab.locator(".paper").evaluate((paper) => ({ height: paper.getBoundingClientRect().height, words: paper.textContent }));
const full = height / (10 * 96);
const pdf = await tab.pdf({ preferCSSPageSize: true, printBackground: true, tagged: true });
await browser.close();

const pages = pdf.toString("latin1").match(/\/Type\s*\/Page\b(?!s)/g)?.length;
console.log(`${pages} page(s), ${(full * 100).toFixed(1)}% full, ${Math.round(pdf.length / 1024)} KB`);
if (pages !== 1 || full < 0.92) throw new Error("The resume has to fill one page. Nothing was written.");
writeFileSync(here("public/resume.pdf"), pdf);
writeFileSync(here("data/printed.json"), JSON.stringify({ words: createHash("sha256").update(words).digest("hex") }, null, 2) + "\n");
