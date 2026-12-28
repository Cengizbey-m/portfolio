import { defineConfig, devices } from "@playwright/test";

// The tests run against the built site. BASE_URL points them at another one, for example the live one.
const baseURL = process.env.BASE_URL ?? "http://localhost:3070";

export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? "github" : "line",
  use: { baseURL, channel: process.env.BROWSER_CHANNEL, trace: "retain-on-failure" },
  projects: [
    { name: "computer", use: { viewport: { width: 1440, height: 900 } } },
    { name: "phone", use: { ...devices["Pixel 7"], channel: process.env.BROWSER_CHANNEL } },
  ],
  webServer: process.env.BASE_URL ? undefined : { command: "npx next start -p 3070", url: baseURL, reuseExistingServer: !process.env.CI },
});
