import { expect, test, type Page } from "@playwright/test";

const stat = (page: Page, name: string) => page.locator(".console-stats div", { hasText: name }).locator("dd");
const news = (page: Page) => page.locator(".console-news");
const button = (page: Page, name: string | RegExp) => page.locator(".console-hand").getByRole("button", { name });

test("Commit Snake: the keys steer it and do not scroll the page", async ({ page, isMobile }) => {
  await page.goto("/arcade/snake");
  await button(page, "Start").click();
  await expect(page.getByText("Snake charmer").first()).toBeVisible();
  const before = await page.evaluate(() => scrollY);
  // Straight ahead lies the first commit. After it, down and into the wall.
  await expect(stat(page, "Commits")).toHaveText("1");
  if (isMobile) await button(page, "down").tap();
  else await page.keyboard.press("ArrowDown");
  await expect(news(page)).toHaveText(/^Merge conflict after \d+ commits?\.$/);
  expect(await page.evaluate(() => scrollY)).toBe(before);
  await page.reload();
  await expect(stat(page, "Best")).not.toHaveText("0");
});

test("Cache Match: all pairs found", async ({ page }) => {
  await page.goto("/arcade/match");
  await button(page, "Deal").click();
  const cards = page.locator(".card");
  await expect(cards.locator("img")).toHaveCount(12);
  const covers = await cards.locator("img").evaluateAll((all) => all.map((img) => (img as HTMLImageElement).src));
  for (const src of new Set(covers)) {
    await cards.nth(covers.indexOf(src)).click();
    await cards.nth(covers.lastIndexOf(src)).click();
  }
  await expect(news(page)).toHaveText("All pairs in 6 looks.");
  await expect(stat(page, "Best")).toHaveText("6");
});

test("Cache Match: two different cards turn back", async ({ page }) => {
  await page.goto("/arcade/match");
  await button(page, "Deal").click();
  const cards = page.locator(".card");
  await expect(cards.locator("img")).toHaveCount(12);
  const covers = await cards.locator("img").evaluateAll((all) => all.map((img) => (img as HTMLImageElement).src));
  await cards.first().click();
  await cards.nth(covers.findIndex((src) => src !== covers[0])).click();
  await expect(page.locator(".card[data-open]")).toHaveCount(2);
  await expect(page.locator(".card[data-open]")).toHaveCount(0);
  await expect(stat(page, "Looks")).toHaveText("1");
});

test("Whack-a-Bug: a bug counts once, however it is pressed", async ({ page }) => {
  await page.goto("/arcade/whack");
  await button(page, "Start").click();
  await page.getByRole("button", { name: "bug", exact: true }).first().click();
  await expect(stat(page, "Score")).toHaveText("1");
  await expect(stat(page, "Streak")).toHaveText(/^[01]$/);
});

test("Ship It: a hit when the box is over the truck, three misses and the shift is over", async ({ page }) => {
  await page.goto("/arcade/shipit");
  await button(page, "Start").click();
  const drop = (hit: boolean) =>
    page.evaluate(async (hit) => {
      const middle = (e: Element) => e.getBoundingClientRect().left + e.getBoundingClientRect().width / 2;
      const [box, truck] = [document.querySelector(".belt-box")!, document.querySelector(".belt-truck")!];
      const press = [...document.querySelectorAll<HTMLButtonElement>(".console-hand button")].find((b) => b.textContent === "Drop it")!;
      for (;;) {
        await new Promise(requestAnimationFrame);
        const { left, right, width } = truck.getBoundingClientRect();
        const at = middle(box);
        const over = at > left + width * 0.25 && at < right - width * 0.25;
        const beside = at < left - 12 || at > right + 12;
        if (!box.hasAttribute("data-drop") && (hit ? over : beside)) return press.click();
      }
    }, hit);
  await drop(true);
  await expect(stat(page, "Shipped")).toHaveText("1");
  for (const left of ["2", "1", "0"]) {
    await drop(false);
    await expect(stat(page, "Tries left")).toHaveText(left);
  }
  await expect(news(page)).toHaveText("The shift is over. 1 shipped.");
});

test("Packet Echo: three rounds, then a lost packet", async ({ page }) => {
  await page.goto("/arcade/echo");
  await page.evaluate(() => {
    const seen: string[] = [];
    Object.assign(window, { seen });
    new MutationObserver((all) => {
      for (const { target, oldValue } of all) if (oldValue === null) seen.push((target as Element).ariaLabel!);
    }).observe(document.querySelector(".pads")!, { subtree: true, attributeFilter: ["data-lit"], attributeOldValue: true });
  });
  const seen = () => page.evaluate(() => (window as unknown as { seen: string[] }).seen.splice(0));
  await button(page, "Start").click();
  let last: string[] = [];
  for (let round = 1; round <= 3; round++) {
    await expect(news(page)).toHaveText("Your turn.");
    await expect(stat(page, "Packets")).toHaveText(String(round));
    last = await seen();
    expect(last).toHaveLength(round);
    for (const pad of last) await page.getByRole("button", { name: pad, exact: true }).click();
    await expect(news(page)).toHaveText("Watch.");
    await seen(); // what my own clicks lit
  }
  await expect(news(page)).toHaveText("Your turn.");
  const [first] = await seen();
  await page.getByRole("button", { name: first === "Red" ? "Blue" : "Red", exact: true }).click();
  await expect(news(page)).toHaveText("Packet lost. You got to 4.");
  await expect(stat(page, "Best")).toHaveText("3");
});

test("Slide Puzzle: solved, and a photo of one's own", async ({ page }) => {
  await page.goto("/arcade/puzzle");
  await button(page, "Shuffle 3 by 3").click();
  const tiles = page.locator(".tiles button");
  const board = (await tiles.evaluateAll((all) => all.map((b) => b.ariaLabel!))).map((label) => (label === "The gap" ? 8 : Number(label.slice(5)) - 1));
  for (const at of solve(board)) await tiles.nth(at).click();
  await expect(news(page)).toHaveText(/^Whole again after \d+ moves\.$/);
  await expect(page.getByText("Picture perfect").first()).toBeVisible();

  const [chooser] = await Promise.all([page.waitForEvent("filechooser"), button(page, "Your photo").click()]);
  await chooser.setFiles("public/covers/bloom-320.webp");
  await expect(news(page)).toHaveText("One tile is missing.");
  await chooser.setFiles({ name: "notes.txt", mimeType: "text/plain", buffer: Buffer.from("not a picture") });
  await expect(news(page)).toHaveText("That file is not a picture this browser can read.");
});

/** The shortest way home for eight tiles: every position is looked at once, so it always ends. */
function solve(start: number[]): number[] {
  const goal = "012345678";
  const from = new Map<string, [string, number] | null>([[start.join(""), null]]);
  const queue = [start.join("")];
  for (let board = queue.shift()!; board !== goal; board = queue.shift()!) {
    const gap = board.indexOf("8");
    for (const at of [gap - 3, gap + 3, gap % 3 ? gap - 1 : -1, gap % 3 < 2 ? gap + 1 : -1]) {
      if (at < 0 || at > 8) continue;
      const next = [...board];
      [next[gap], next[at]] = [next[at], next[gap]];
      const key = next.join("");
      if (from.has(key)) continue;
      from.set(key, [board, at]);
      queue.push(key);
    }
  }
  const way: number[] = [];
  for (let step = from.get(goal); step; step = from.get(step[0])) way.unshift(step[1]);
  return way;
}
