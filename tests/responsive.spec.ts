import { test, expect } from "@playwright/test";

const widths = [320, 360, 375, 390, 414, 768, 1024, 1440];

for (const width of widths) {
  test(`Homepage responsive at ${width}px`, async ({ page }) => {
    await page.setViewportSize({
      width,
      height: 900
    });

    await page.goto("http://localhost:3000", {
      waitUntil: "domcontentloaded"
    });

    await expect(page.locator("main")).toBeVisible();

    const layout = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      content: document.documentElement.scrollWidth
    }));

    expect(layout.content).toBeLessThanOrEqual(
      layout.viewport + 1
    );

    await expect(
      page.locator("#ingredients")
    ).toBeVisible();

    await expect(
      page.locator("#order")
    ).toBeVisible();

    await expect(
      page.locator("footer")
    ).toBeVisible();
  });
}