import { expect, test } from "@playwright/test";
import { createHash } from "node:crypto";
import printed from "../data/printed.json" with { type: "json" };

test("title screen: the arrow keys move the marker and Enter opens", async ({ page, isMobile }) => {
  test.skip(isMobile, "a phone has no arrow keys");
  await page.goto("/");
  const menu = page.getByRole("navigation", { name: "Start menu" });
  await menu.getByRole("link", { name: "Projects" }).focus();
  await page.keyboard.press("ArrowDown");
  await expect(menu.getByRole("link", { name: "Resume" })).toBeFocused();
  await page.keyboard.press("ArrowUp");
  await page.keyboard.press("ArrowUp");
  await expect(menu.getByRole("link", { name: "Arcade" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/arcade$/);
});

test("title screen: the streetcar drives when the page is scrolled", async ({ page }) => {
  await page.goto("/");
  const left = () => page.locator(".title-tram").evaluate((tram) => tram.getBoundingClientRect().left);
  const parked = await left();
  await page.evaluate(() => scrollTo({ top: 300, behavior: "instant" }));
  await expect.poll(left).toBeGreaterThan(parked + 100);
});

test("a box that is opened moves its own cover to the next page and no other", async ({ page }) => {
  await page.goto("/projects");
  await page.evaluate(() => {
    const seen = ((window as unknown as { moved: Set<string> }).moved = new Set<string>());
    const look = () => {
      for (const { effect } of document.getAnimations()) {
        const name = (effect as KeyframeEffect | null)?.pseudoElement?.match(/\((cover-.+)\)$/)?.[1];
        if (name) seen.add(name);
      }
      requestAnimationFrame(look);
    };
    look();
  });
  await page.getByRole("link", { name: /^Bloom/ }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Bloom");
  await expect.poll(() => page.evaluate(() => [...(window as unknown as { moved: Set<string> }).moved])).toEqual(["cover-bloom"]);
});

test("shelf: a chosen box shows its back, and the box opens", async ({ page }) => {
  await page.goto("/");
  const back = page.getByRole("tabpanel");
  await expect(back).toContainText("Bookings used to be a phone full of messages");
  await page.getByRole("tab", { name: /^Feather/ }).click();
  await expect(back).toContainText("First of more than fifty");
  await expect(back).toHaveCount(1);
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("tab", { name: /^Cited/ })).toBeFocused();
  await expect(back).toContainText("It has to show the section");
  await back.getByRole("link", { name: "Open the box" }).click();
  await expect(page).toHaveURL(/\/projects\/cited$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Cited");
});

test("shelf: a swipe on the phone chooses the box in the middle", async ({ page, isMobile }) => {
  test.skip(!isMobile, "on a wide screen the shelf does not scroll");
  await page.goto("/");
  const shelf = page.getByRole("tablist", { name: "Projects" });
  await shelf.scrollIntoViewIfNeeded();
  await shelf.evaluate((row) => row.scrollTo({ left: row.scrollWidth }));
  await expect(page.getByRole("tab", { name: /^This site/ })).toHaveAttribute("aria-selected", "true");
  await expect(page.getByRole("tabpanel")).toContainText("Every cover is a program");
});

test("shelf: a box chosen with a key stays chosen while the shelf is still moving", async ({ page, isMobile }) => {
  test.skip(!isMobile, "on a wide screen the shelf does not scroll");
  await page.goto("/");
  const shelf = page.getByRole("tablist", { name: "Projects" });
  // A slow phone: the shelf gets stuck on the way, at the third box.
  await shelf.evaluate(
    (row) => (row.scrollTo = () => row.querySelectorAll("[role=tab]")[2].scrollIntoView({ inline: "center" })),
  );
  await page.getByRole("tab").first().focus();
  await page.keyboard.press("End");
  await page.waitForTimeout(300);
  await expect(page.getByRole("tab", { name: /^This site/ })).toHaveAttribute("aria-selected", "true");
});

test("pictures: they open in full size, turn with the arrow keys and close with Escape", async ({ page }) => {
  await page.goto("/projects/bloom");
  const pictures = page.locator(".shots button");
  const count = await pictures.count();
  await pictures.first().click();
  const viewer = page.getByRole("dialog", { name: "Pictures of Bloom" });
  await expect(viewer).toContainText(`1 of ${count}`);
  await page.keyboard.press("ArrowLeft");
  await expect(viewer).toContainText(`${count} of ${count}`);
  await page.keyboard.press("Escape");
  await expect(viewer).toBeHidden();
  await expect(pictures.first()).toBeFocused();
});

test("the light follows the button, and the next page remembers it", async ({ page }) => {
  await page.goto("/about");
  const html = page.locator("html");
  const wasDay = await html.evaluate((root) => root.classList.contains("light"));
  await page.getByRole("button", { name: wasDay ? /^Switch to night/ : /^Switch to day/ }).click();
  await expect(html).toHaveClass(wasDay ? /^(?!.*\blight\b)/ : /\blight\b/);
  await page.goto("/projects");
  await expect(html).toHaveClass(wasDay ? /^(?!.*\blight\b)/ : /\blight\b/);
});

test("phone menu: it pauses the page and leads on", async ({ page, isMobile }) => {
  test.skip(!isMobile, "a wide screen has room for the links");
  await page.goto("/about");
  await page.getByRole("button", { name: "Menu" }).tap();
  const menu = page.getByRole("dialog", { name: "Menu" });
  await expect(menu.getByRole("link", { name: /^About/ })).toHaveAttribute("aria-current", "page");
  await menu.getByRole("link", { name: /^Projects/ }).tap();
  await expect(page).toHaveURL(/\/projects$/);
  await expect(menu).toBeHidden();
});

test("contact form: words are not lost when a message cannot be sent", async ({ page }) => {
  await page.goto("/contact");
  await page.getByLabel("Your name").fill("Ada");
  await page.getByLabel("Your email").fill("ada@example.com");
  // Long enough for the browser and too short for the server, so nothing is sent from any place this test runs.
  await page.getByLabel("Message").fill("         hi");
  await page.getByRole("button", { name: "Send it" }).click();
  await expect(page.locator("form").getByRole("status")).toHaveText("Please write a little more detail (10+ characters).");
  await expect(page.getByLabel("Your name")).toHaveValue("Ada");
  await expect(page.getByLabel("Your email")).toHaveValue("ada@example.com");
  await expect(page.getByLabel("Message")).toHaveValue("         hi");
});

test("old addresses lead to the new pages, and a wrong one says so", async ({ page, request }) => {
  for (const [from, to] of Object.entries({
    "/library": "/projects",
    "/library/arcade/snake": "/arcade/snake",
    "/store": "/projects",
    "/badges": "/arcade",
    "/resume/print": "/resume",
  })) {
    const answer = await request.get(from, { maxRedirects: 0 });
    expect([from, answer.status(), new URL(answer.headers().location, "http://here").pathname]).toEqual([from, 308, to]);
    expect((await request.get(to)).status(), to).toBe(200);
  }
  const lost = await page.goto("/projects/half-life-3");
  expect(lost?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("This box is empty");
});

test("the PDF was printed from the resume that is on the page", async ({ page, request }) => {
  await page.goto("/resume");
  const words = await page.locator(".paper").evaluate((paper) => paper.textContent!);
  expect(createHash("sha256").update(words).digest("hex"), "run npm run resume again").toBe(printed.words);
  const link = page.getByRole("link", { name: "Download the PDF" });
  const pdf = await request.get((await link.getAttribute("href"))!);
  expect(pdf.headers()["content-type"]).toBe("application/pdf");
  await expect(link).toHaveAttribute("download", "Muhammed-Cengiz-Full-Stack-Developer.pdf");
});

for (const refuses of [true, false])
  test(`contact: the copy button shows the address when the browser ${refuses ? "refuses" : "has no clipboard"}`, async ({ page }) => {
    await page.addInitScript((refuses) => {
      const value = refuses ? { writeText: () => Promise.reject(new Error("no")) } : undefined;
      Object.defineProperty(navigator, "clipboard", { value, configurable: true });
    }, refuses);
    await page.goto("/contact");
    const copy = page.getByRole("main").getByRole("button", { name: "Copy the address" });
    await copy.click();
    await expect(page.getByRole("main").getByRole("button", { name: /@/ })).toBeVisible();
  });
