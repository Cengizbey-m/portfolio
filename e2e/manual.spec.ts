import { expect, test, type Page } from "@playwright/test";

const figure = (page: Page, id: string) => page.locator(`#${id} figure`);
const says = (page: Page, id: string) => figure(page, id).locator(".fm-says");

test("the clerk signs with a real key, and the seal breaks with one letter", async ({ page }) => {
  await page.goto("/manual/tpm");
  const booth = figure(page, "clerk");
  await booth.getByRole("button", { name: "Push it through" }).click();
  await expect(says(page, "clerk")).toContainText("fits");
  await booth.getByRole("button", { name: "Change one letter" }).click();
  await expect(says(page, "clerk")).toContainText("doesn't fit");
  await booth.getByRole("button", { name: "Ask for the stamp itself" }).click();
  await expect(booth).toContainText(/InvalidAccess/);
});

test("the server lets in the honest evening and nobody else", async ({ page }) => {
  await page.goto("/manual/tpm");
  const strip = figure(page, "question");
  const evenings = strip.getByRole("group", { name: "Pick an evening" }).getByRole("button");
  await expect(evenings).toHaveCount(5);
  await expect(strip).toContainText("Come in. Have fun.");
  for (let i = 1; i < 5; i++) {
    await evenings.nth(i).click();
    await expect(strip).not.toContainText("Come in. Have fun.");
  }
  await evenings.first().click();
  await expect(strip).toContainText("Come in. Have fun.");
});

test("the signs lead through the practice BIOS, by keyboard alone", async ({ page, isMobile }) => {
  test.skip(isMobile, "a phone has no keys");
  await page.goto("/manual/tpm");
  await figure(page, "before").getByRole("button", { name: "Gigabyte" }).click();
  await figure(page, "before").getByRole("button", { name: "AMD" }).click();
  await expect(figure(page, "before").locator(".signs li")).toHaveText(["Settings", "Miscellaneous", "AMD CPU fTPM", "Enabled"]);

  const screen = figure(page, "practice").getByRole("application");
  await figure(page, "practice").getByRole("button", { name: "Press the power button" }).click();
  await expect(screen).toContainText("Press Del to enter the BIOS");
  await page.keyboard.press("Delete");
  const down = async (label: string) => {
    for (let i = 0; i < 12 && !(await screen.locator(".bios-rows [data-on]").innerText()).includes(label); i++)
      await page.keyboard.press("ArrowDown");
    await expect(screen.locator(".bios-rows [data-on]")).toContainText(label);
  };
  for (let i = 0; i < 8 && (await screen.locator(".bios-tabs [data-on]").innerText()) !== "Settings"; i++)
    await page.keyboard.press("ArrowRight");
  await down("Miscellaneous");
  await page.keyboard.press("Enter");
  await down("AMD CPU fTPM");
  await page.keyboard.press("Enter");
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  await expect(screen.locator(".bios-rows [data-on]")).toContainText("[Enabled]");
  await page.keyboard.press("F10");
  await page.keyboard.press("y");
  await expect(screen).toContainText("The TPM is ready for use.", { timeout: 10_000 });
  await expect(page.getByText("First boot").first()).toBeVisible();
});

test("too slow for the logo: Windows starts, and nothing is broken", async ({ page }) => {
  await page.clock.install();
  await page.goto("/manual/tpm");
  const practice = figure(page, "practice");
  await practice.getByRole("button", { name: "Press the power button" }).click();
  await expect(practice.getByRole("application")).toContainText("to enter the BIOS");
  await page.clock.runFor(7000);
  await expect(practice.getByRole("application")).toContainText("Compatible TPM cannot be found.");
  await expect(says(page, "practice")).toContainText("Windows was faster");
});

test("a dotted word opens its slip, and Escape puts it back", async ({ page }) => {
  await page.goto("/manual/tpm");
  const word = page.locator("#paint").getByRole("button", { name: "firmware", exact: true });
  await word.click();
  const slip = page.locator("#word-firmware");
  await expect(slip).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(slip).toBeHidden();
  await expect(word).toBeFocused();
});

test("the words at the back can be searched", async ({ page }) => {
  await page.goto("/manual");
  const back = page.locator("#words");
  await expect(back.locator("dt").first()).toHaveText("2FA");
  await page.getByLabel("Find a word").fill("tpm");
  await expect(back.locator("dt").first()).toHaveText("fTPM");
  await page.getByLabel("Find a word").fill("flux capacitor");
  await expect(back).toContainText("Not in here yet.");
  await page.getByLabel("Find a word").fill("firmware");
  await back.getByRole("link", { name: "Page 9" }).click();
  await expect(page).toHaveURL(/\/manual\/tpm#paint$/);
});
