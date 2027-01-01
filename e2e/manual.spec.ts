import { expect, test, type Page } from "@playwright/test";

const figure = (page: Page, id: string) => page.locator(`#${id} figure`);
const says = (page: Page, id: string) => figure(page, id).locator(".fm-says");

/** Opens a page and waits until React has picked it up. A click that comes earlier gets lost. */
async function open(page: Page, path: string) {
  await page.goto(path);
  await page.waitForFunction(() =>
    Object.keys(document.querySelector("main button, main input") ?? {}).some((key) => key.startsWith("__react")),
  );
}

/** Moves the bar in the practice BIOS, with nothing but the keys of a real one. */
function keys(page: Page) {
  const screen = figure(page, "practice").getByRole("application");
  const walk = async (key: string, bar: string, label: RegExp) => {
    for (let i = 0; i < 14 && !label.test(await screen.locator(bar).innerText()); i++) await page.keyboard.press(key);
    await expect(screen.locator(bar)).toHaveText(label);
  };
  return {
    screen,
    tab: (name: string) => walk("ArrowRight", ".bios-tabs [data-on]", new RegExp(`^${name}$`)),
    open: async (label: string) => {
      await walk("ArrowDown", ".bios-rows [data-on]", new RegExp(label));
      await page.keyboard.press("Enter");
    },
    set: async (value: string) => {
      await walk("ArrowDown", ".bios-box [data-on]", new RegExp(`^${value}$`));
      await page.keyboard.press("Enter");
      await expect(screen.locator(".bios-rows [data-on]")).toContainText(`[${value}]`);
    },
  };
}

test("the clerk signs with a real key, and the seal breaks with one letter", async ({ page }) => {
  await open(page, "/manual/tpm");
  const booth = figure(page, "clerk");
  const push = booth.getByRole("button", { name: "Push it through" });
  await push.press("Enter");
  await expect(says(page, "clerk")).toContainText("The stamp fits.");
  await expect(push, "the button keeps the focus while the clerk works").toBeFocused();
  await booth.getByRole("button", { name: "Change one letter" }).click();
  await expect(says(page, "clerk")).toContainText("doesn’t fit any more");
  await booth.getByRole("button", { name: "Ask for the stamp itself" }).click();
  await expect(says(page, "clerk")).toContainText("Your browser made this stamp in such a way that nobody can have it");
});

test("the server lets in the honest evening and nobody else", async ({ page }) => {
  await open(page, "/manual/tpm");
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
  await open(page, "/manual/tpm");
  await figure(page, "before").getByRole("button", { name: "Gigabyte" }).click();
  await figure(page, "before").getByRole("button", { name: "AMD" }).click();
  await expect(figure(page, "before").locator(".signs li")).toHaveText(["Settings", "Miscellaneous", "AMD CPU fTPM", "Enabled"]);

  const { screen, ...go } = keys(page);
  await figure(page, "practice").getByRole("button", { name: "Press the power button" }).press("Enter");
  await expect(screen).toContainText("Press Del to enter the BIOS");
  await page.keyboard.press("Delete");
  await go.tab("Settings");
  await go.open("Miscellaneous");
  await go.open("AMD CPU fTPM");
  await go.set("Enabled");
  await page.keyboard.press("F10");
  await page.keyboard.press("Shift+Y");
  await expect(screen).toContainText("The TPM is ready for use.", { timeout: 10_000 });
  await expect(page.getByText("First boot").first()).toBeVisible();
});

test("the same walk with a finger, past the notice that ASUS shows", async ({ page, isMobile }) => {
  await open(page, "/manual/tpm");
  const signs = figure(page, "before");
  await signs.getByRole("button", { name: "ASUS" }).click();
  await signs.getByRole("button", { name: "Intel" }).click();

  const practice = figure(page, "practice");
  const screen = practice.getByRole("application");
  const touch = async (label: string) => {
    const spot = screen.getByText(label, { exact: true });
    await (isMobile ? spot.tap() : spot.click());
  };
  await practice.getByRole("button", { name: "Press the power button" }).click();
  await practice.getByRole("button", { name: "Del" }).click();
  await touch("Advanced");
  await touch("▸ PCH-FW Configuration");
  await touch("PTT");
  await touch("Enabled");
  await expect(screen.locator(".bios-box")).toContainText("Notice");
  await expect(screen.locator("[aria-live]")).toContainText("Notice");
  await touch("OK (Enter)");
  await practice.getByRole("button", { name: "F10" }).click();
  await touch("Yes (Y)");
  await expect(screen).toContainText("The TPM is ready for use.", { timeout: 10_000 });
});

test("a laptop gets words to look out for instead of a way nobody knows", async ({ page }) => {
  await open(page, "/manual/tpm");
  const signs = figure(page, "before");
  await signs.getByRole("button", { name: "Another PC" }).click();
  await expect(signs.locator(".signs li").first()).toHaveText("Security, Advanced or Trusted Computing");
  await expect(says(page, "before")).toContainText("Laptops and ready-made PCs");
});

test("an answer for people in a hurry can point at a page", async ({ page }) => {
  await open(page, "/manual/tpm");
  await page.locator(".fm-hurry").getByRole("link", { name: "page 14" }).click();
  await expect(page).toHaveURL(/#before$/);
});

test("too slow for the logo: Windows starts, and nothing is broken", async ({ page }) => {
  await page.clock.install();
  await open(page, "/manual/tpm");
  const practice = figure(page, "practice");
  await practice.getByRole("button", { name: "Press the power button" }).click();
  await expect(practice.getByRole("application")).toContainText("to enter the BIOS");
  await expect(says(page, "practice")).toContainText("Press Del now.");
  await page.clock.runFor(7000);
  await expect(practice.getByRole("application")).toContainText("Compatible TPM cannot be found.");
  await expect(says(page, "practice")).toContainText("Windows was faster");
});

test("a dotted word opens its slip, and Escape puts it back", async ({ page }) => {
  await open(page, "/manual/tpm");
  const word = page.locator("#paint").getByRole("button", { name: "firmware", exact: true });
  await word.press("Enter"); // Safari gives a clicked button no focus
  const slip = page.locator("#word-firmware");
  await expect(slip).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(slip).toBeHidden();
  await expect(word).toBeFocused();
});

test("the words at the back can be searched", async ({ page }) => {
  await open(page, "/manual");
  const back = page.locator("#words");
  await expect(back.locator("dt").first()).toHaveText("2FA");
  await page.getByLabel("Find a word").fill("tpm");
  await expect(back.locator("dt").first()).toHaveText("TPM");
  await page.getByLabel("Find a word").fill("motherboard");
  await expect(back.locator("dt").first()).toHaveText("Mainboard");
  await page.getByLabel("Find a word").fill("flux capacitor");
  await expect(back).toContainText("Not in here yet.");
  await page.getByLabel("Find a word").fill("firmware");
  await back.getByRole("link", { name: "Page 9" }).click();
  await expect(page).toHaveURL(/\/manual\/tpm#paint$/);
});

test("whoever gets up first decides what the others see", async ({ page }) => {
  await open(page, "/manual/secure-boot");
  const row = figure(page, "first");
  await expect(says(page, "first")).toContainText("bootkit");
  await expect(row).toContainText("All quiet here.");
  const slider = row.getByRole("slider");
  await slider.focus();
  for (let i = 0; i < 4; i++) await page.keyboard.press("ArrowRight");
  await expect(slider).toHaveAttribute("aria-valuetext", "Before the game");
  await expect(row).toContainText("You there. Out!");
});

test("the bouncer checks real cards, until somebody sends the bouncer home", async ({ page }) => {
  await open(page, "/manual/secure-boot");
  const door = figure(page, "bouncer");
  const next = (name: string) => door.getByRole("button", { name, exact: true }).click();
  await next("Linux");
  await expect(door.getByRole("img")).toHaveAccessibleName("Linux is let in.");
  await next("Cheat, stolen card");
  await expect(door.getByRole("img")).toHaveAccessibleName("Cheat, stolen card stays outside.");
  await expect(says(page, "bouncer")).toContainText("It doesn’t fit this file.");
  await next("Send the bouncer home");
  await expect(door.getByRole("img")).toHaveAccessibleName("Cheat, stolen card is let in.");
});

test("a real card on an old file gets in, until the second list knows the file", async ({ page }) => {
  await open(page, "/manual/secure-boot");
  const coat = figure(page, "coat");
  const list = coat.getByRole("button", { name: "Send the new list" });
  await expect(list).toHaveAttribute("aria-disabled", "true");
  await coat.getByRole("button", { name: "Let it in" }).click();
  await expect(says(page, "coat")).toContainText("in it went");
  await list.click();
  await expect(says(page, "coat")).toContainText("this fingerprint is on the second list");
  await coat.getByRole("button", { name: "Change one letter" }).click();
  await expect(says(page, "coat")).toContainText("the card doesn’t fit any more");
});

test("the names run out during 2026, and most PCs don't care", async ({ page }) => {
  await open(page, "/manual/secure-boot");
  const wall = figure(page, "names");
  await expect(says(page, "names")).toContainText("It still starts.");
  await wall.getByRole("slider").focus();
  await page.keyboard.press("Home");
  await expect(says(page, "names")).toContainText("All three names are still good");
  await page.keyboard.press("End");
  await wall.getByRole("button", { name: "New names arrived" }).click();
  await expect(says(page, "names")).toContainText("none of the three days makes a difference");
  await wall.getByRole("button", { name: "Old BIOS, set to defaults" }).click();
  await expect(says(page, "names")).toContainText("Windows doesn’t start");
});

test("Legacy means stop", async ({ page }) => {
  await open(page, "/manual/secure-boot");
  await figure(page, "before").getByRole("button", { name: "Legacy" }).click();
  await expect(says(page, "before")).toContainText("Stop.");
  await figure(page, "before").getByRole("button", { name: "UEFI" }).click();
  await figure(page, "before").getByRole("button", { name: "On", exact: true }).click();
  await expect(says(page, "before")).toContainText("It is on already.");
});

test("Secure Boot stays grey until the back door is shut", async ({ page, isMobile }) => {
  await open(page, "/manual/secure-boot");
  const practice = figure(page, "practice");
  const screen = practice.getByRole("application");
  const touch = async (label: string) => {
    const spot = screen.getByText(label, { exact: true });
    await (isMobile ? spot.tap() : spot.click());
  };
  await practice.getByRole("button", { name: "Another PC" }).click();
  await practice.getByRole("button", { name: "Press the power button" }).click();
  await practice.getByRole("button", { name: "Del" }).click();
  await touch("Security");
  await touch("Secure Boot");
  await expect(screen.locator(".bios-box"), "a grey switch doesn’t open").toHaveCount(0);
  await touch("Boot");
  await touch("Legacy Support");
  await touch("Disabled");
  await touch("Security");
  await touch("Secure Boot");
  await touch("Enabled");
  await practice.getByRole("button", { name: "F10" }).click();
  await touch("Yes (Y)");
  await expect(screen.locator("dd[data-on]")).toHaveText("On", { timeout: 10_000 });
});

test("the way to both switches is on the page before the practice BIOS is on", async ({ page }) => {
  await open(page, "/manual/secure-boot");
  const practice = figure(page, "practice");
  await practice.getByRole("button", { name: "ASUS" }).click();
  await expect(practice.locator(".pc-ways li")).toHaveText([/Launch CSM: Disabled$/, /OS Type: Windows UEFI mode$/]);
});

test("nothing keeps people waiting who asked for less motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await open(page, "/manual/tpm");
  // Every rule of the page that asks for a delay, tried on an element of its own.
  const late = await page.evaluate(() => {
    const rules = (list: CSSRuleList): CSSRule[] =>
      [...list].flatMap((rule) => ("cssRules" in rule ? [rule, ...rules(rule.cssRules as CSSRuleList)] : [rule]));
    const probe = document.body.appendChild(document.createElement("i"));
    const found = [...document.styleSheets]
      .flatMap((sheet) => rules(sheet.cssRules))
      .filter((rule): rule is CSSStyleRule => rule instanceof CSSStyleRule && parseFloat(rule.style.animationDelay) > 0)
      .map((rule) => {
        probe.style.animationDelay = rule.style.animationDelay;
        return parseFloat(getComputedStyle(probe).animationDelay);
      });
    probe.remove();
    return found;
  });
  expect(late.length).toBeGreaterThan(0);
  expect(Math.max(...late)).toBe(0);
});

test("the time under the logo runs out in steps for somebody who asked for less motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await open(page, "/manual/tpm");
  const practice = figure(page, "practice");
  await practice.getByRole("button", { name: "Press the power button" }).click();
  const left = () =>
    practice.locator(".pc-logo i").evaluate((bar: HTMLElement) => bar.getBoundingClientRect().width / bar.offsetWidth);
  await expect.poll(left).toBeLessThan(0.95);
  expect(await left()).toBeGreaterThan(0.3);
});

test("the monitor is no stop for the Tab key until it is on", async ({ page, isMobile }) => {
  test.skip(isMobile, "a phone has no keys");
  await open(page, "/manual/tpm");
  const practice = figure(page, "practice");
  const power = practice.getByRole("button", { name: "Press the power button" });
  await power.focus();
  await page.keyboard.press("Shift+Tab");
  await expect(practice.getByRole("application")).not.toBeFocused();
});

test("a small phone shows every name and every fingerprint in one piece", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await open(page, "/manual/secure-boot");
  // How far a text reaches over the inner edge of the plate that it stands on, and how many lines it needs.
  const over = await figure(page, "names")
    .locator(".names-wall li")
    .evaluateAll((plates) =>
      plates.map((plate) => {
        const range = document.createRange();
        range.selectNodeContents(plate);
        return range.getBoundingClientRect().right - (plate.getBoundingClientRect().right - 5);
      }),
    );
  expect(Math.max(...over)).toBeLessThanOrEqual(0);
  const prints = figure(page, "coat").locator(".coat-print code, .coat-list li");
  await expect(prints.filter({ hasText: /^[0-9A-F ]+$/ })).toHaveCount(2); // a slow browser is still counting
  const lines = await prints.evaluateAll((prints) =>
    prints.map((print) => {
      const range = document.createRange();
      range.selectNodeContents(print);
      return new Set([...range.getClientRects()].map(({ top }) => Math.round(top))).size;
    }),
  );
  expect(lines.length).toBeGreaterThan(1);
  expect(Math.max(...lines)).toBe(1);
  // The tabs along the top edge are all there, too.
  const tabs = page.locator(".fm-tabs a");
  await expect(tabs.last()).toBeInViewport({ ratio: 0.98 }); // Safari cuts a fraction of a pixel off the bottom
});

test("both switches of Secure Boot, by keyboard alone", async ({ page, isMobile }) => {
  test.skip(isMobile, "a phone has no keys");
  await open(page, "/manual/secure-boot");
  const practice = figure(page, "practice");
  const { screen, ...go } = keys(page);
  await practice.getByRole("button", { name: "ASUS" }).press("Enter");
  await practice.getByRole("button", { name: "Press the power button" }).press("Enter");
  await expect(screen).toContainText("to enter the BIOS");
  await page.keyboard.press("Delete");
  await go.tab("Boot");
  await go.open("CSM");
  await go.open("Launch CSM");
  await go.set("Disabled");
  await page.keyboard.press("Escape");
  await go.open("Secure Boot");
  await go.open("OS Type");
  await go.set("Windows UEFI mode");
  await page.keyboard.press("F10");
  await page.keyboard.press("y");
  await expect(screen.locator("dd[data-on]")).toHaveText("On", { timeout: 10_000 });
});

/** A slow phone: the first signatures of a page take longer than the ones that somebody asks for afterwards. */
const slowAtFirst = (page: Page, signatures: number) =>
  page.addInitScript((slow) => {
    const sign = crypto.subtle.sign.bind(crypto.subtle);
    let asked = 0;
    crypto.subtle.sign = async (...what: Parameters<SubtleCrypto["sign"]>) => {
      if (asked++ < slow) await new Promise((done) => setTimeout(done, 900));
      return sign(...what);
    };
  }, signatures);

test("a click that comes before the cards are signed still counts", async ({ page }) => {
  await slowAtFirst(page, 2);
  await open(page, "/manual/secure-boot");
  const door = figure(page, "bouncer");
  await door.getByRole("button", { name: "Linux", exact: true }).click();
  await figure(page, "coat").getByRole("button", { name: "Let it in" }).click();
  await expect(says(page, "coat")).toContainText("in it went");
  await page.waitForTimeout(300);
  await expect(door.getByRole("img")).toHaveAccessibleName("Linux is let in.");
});

test("a slow first evening doesn't take the place of the one that was picked", async ({ page }) => {
  await slowAtFirst(page, 1);
  await open(page, "/manual/tpm");
  const evening = figure(page, "question").getByRole("button", { name: "Old answer" });
  await evening.click();
  await expect(evening).toHaveAttribute("aria-pressed", "true");
  await page.waitForTimeout(1200);
  await expect(evening).toHaveAttribute("aria-pressed", "true");
});

/** Clicks a button in the very moment React touches it, when the page is only half awake. */
const clickAtOnce = (page: Page, css: string) =>
  page.addInitScript((where) => {
    const { port1, port2 } = new MessageChannel();
    port1.onmessage = () => {
      const button = document.querySelector<HTMLButtonElement>(where);
      if (button && Object.keys(button).some((key) => key.startsWith("__reactProps"))) button.click();
      else port2.postMessage(0);
    };
    port2.postMessage(0);
  }, css);

test("the click that wakes the page up counts as well", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));

  await clickAtOnce(page, "#question .fm-tools button:nth-of-type(3)");
  await page.goto("/manual/tpm");
  await expect(figure(page, "question").getByRole("button", { name: "Old answer" })).toHaveAttribute("aria-pressed", "true");

  await clickAtOnce(page, "#bouncer .fm-tools button:nth-of-type(2)");
  await clickAtOnce(page, "#coat .fm-tools button:nth-of-type(1)");
  await page.goto("/manual/secure-boot");
  await expect(figure(page, "bouncer").getByRole("img")).toHaveAccessibleName("Linux is let in.");
  await expect(says(page, "coat")).toContainText("in it went");
  expect(errors).toEqual([]);
});
