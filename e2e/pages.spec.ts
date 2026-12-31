import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { games } from "../data/games";
import { chapters } from "../data/manual";
import { projects } from "../data/projects";

const pages = [
  "/",
  "/projects",
  ...projects.map(({ slug }) => `/projects/${slug}`),
  "/about",
  "/contact",
  "/resume",
  "/arcade",
  ...games.map(({ slug }) => `/arcade/${slug}`),
  "/manual",
  ...chapters.map(({ slug }) => `/manual/${slug}`),
  "/patch-notes",
  "/replay",
];

// Colours are judged when they stand still.
test.use({ contextOptions: { reducedMotion: "reduce" } });

for (const path of pages) {
  test(`${path} is sound, by night and by day`, async ({ page }) => {
    const faults: string[] = [];
    page.on("pageerror", (error) => faults.push(String(error)));
    page.on("console", (message) => {
      // Vercel counts visits with a script that exists only on Vercel.
      if (message.type() === "error" && !(message.text() + message.location().url).includes("/_vercel/")) faults.push(message.text());
    });

    await page.goto(path);
    await expect(page.locator("h1")).toHaveCount(1);
    const canonical = await page.locator("link[rel=canonical]").getAttribute("href");
    expect(new URL(canonical!).pathname).toBe(path);

    for (const light of [false, true]) {
      await page.evaluate(async (on) => {
        document.documentElement.classList.toggle("light", on);
        const changes = document.getAnimations().filter((animation) => animation instanceof CSSTransition);
        await Promise.allSettled(changes.map(({ finished }) => finished));
      }, light);
      const sideways = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      expect(sideways, "the page can be pushed sideways").toBeLessThanOrEqual(0);
      const { violations } = await new AxeBuilder({ page }).analyze();
      expect(violations.map(({ id, nodes }) => `${id}: ${nodes.map(({ target }) => target.join(" ")).join(" | ")}`), light ? "day" : "night").toEqual([]);
    }
    expect(faults).toEqual([]);
  });
}

test("the sitemap lists every page, and each has its own title, description and share picture", async ({ request }) => {
  const listed = [...(await (await request.get("/sitemap.xml")).text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => new URL(url).pathname);
  expect(listed.toSorted()).toEqual(pages.toSorted());

  const heads = await Promise.all(
    pages.map(async (path) => {
      const html = await (await request.get(path)).text();
      const read = (pattern: RegExp) => html.match(pattern)?.[1] ?? "";
      return { title: read(/<title>([^<]*)/), description: read(/<meta name="description" content="([^"]*)/), picture: read(/<meta property="og:image" content="([^"]*)/) };
    }),
  );
  expect(new Set(heads.map(({ title }) => title)).size).toBe(pages.length);
  expect(new Set(heads.map(({ description }) => description)).size).toBe(pages.length);
  for (const picture of new Set(heads.map(({ picture }) => picture))) {
    const { pathname, search } = new URL(picture);
    const answer = await request.get(pathname + search);
    expect(answer.headers()["content-type"], picture).toBe("image/jpeg");
  }
});
