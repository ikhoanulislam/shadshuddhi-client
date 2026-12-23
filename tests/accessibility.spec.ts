import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const routes = [
  "/",
  "/product",
  "/cart",
  "/checkout",
  "/contact",
  "/privacy",
  "/terms",
  "/delivery-returns"
];

for (const route of routes) {
  test(`Accessibility audit: ${route}`, async ({ page }) => {
    const response = await page.goto(
      `http://localhost:3000${route}`,
      { waitUntil: "domcontentloaded" }
    );

    expect(response?.status()).toBe(200);

    await expect(page.locator("main")).toBeVisible();

    await page.evaluate(async () => {
      await document.fonts.ready;
    });

    const results = await new AxeBuilder({ page })
      .withTags([
        "wcag2a",
        "wcag2aa",
        "wcag21a",
        "wcag21aa",
        "wcag22aa"
      ])
      .analyze();

    const violations = results.violations.map((item) => ({
      id: item.id,
      impact: item.impact,
      description: item.description,
      helpUrl: item.helpUrl,
      elements: item.nodes.map((node) => ({
        target: node.target,
        summary: node.failureSummary
      }))
    }));

    expect(
      violations,
      JSON.stringify(violations, null, 2)
    ).toEqual([]);
  });
}

test("Homepage document structure", async ({ page }) => {
  await page.goto("http://localhost:3000");

  await expect(page.locator("html"))
    .toHaveAttribute("lang", /^bn(?:-BD)?$/);

  await expect(page.locator("main")).toHaveCount(1);
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.locator("footer")).toHaveCount(1);
});

test("Keyboard navigation", async ({ page }) => {
  await page.goto("http://localhost:3000");

  await page.keyboard.press("Tab");

  const focused = await page.evaluate(() => {
    const element = document.activeElement;

    return {
      tag: element?.tagName,
      href: element?.getAttribute("href"),
      text: element?.textContent?.trim()
    };
  });

  expect(focused.tag).toBe("A");
  expect(focused.href).toBe("#main-content");
});

test("Reduced motion preference", async ({ page }) => {
  await page.emulateMedia({
    reducedMotion: "reduce"
  });

  await page.goto("http://localhost:3000");

  const behavior = await page.evaluate(() =>
    getComputedStyle(document.documentElement)
      .scrollBehavior
  );

  expect(behavior).toBe("auto");
});