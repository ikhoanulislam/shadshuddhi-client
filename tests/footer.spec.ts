import { test, expect } from "@playwright/test";

test("Homepage has exactly one footer", async ({ page }) => {
  await page.goto("/");

  const footer = page.locator("footer[data-site-footer]");

  await expect(footer).toHaveCount(1);
  await expect(footer).toBeVisible();
});

test("Footer support routes are available", async ({ page }) => {
  const routes = [
    "/contact",
    "/privacy",
    "/terms",
    "/delivery-returns",
    "/image-credits"
  ];

  for (const route of routes) {
    const response = await page.goto(route);
    expect(response?.ok(), route).toBeTruthy();
  }
});

test("Footer homepage anchors have valid targets", async ({ page }) => {
  await page.goto("/");

  const links = await page
    .locator('footer a[href^="/#"]')
    .evaluateAll(elements =>
      elements.map(element =>
        element.getAttribute("href") || ""
      )
    );

  expect(links.length).toBeGreaterThan(0);

  for (const href of links) {
    const id = href.slice(2);

    await expect(
      page.locator(`[id="${id}"]`)
    ).toHaveCount(1);
  }
});

test("Inactive social icons are not focusable", async ({ page }) => {
  await page.goto("/");

  const icons = page.locator(
    'footer span[aria-hidden="true"]'
  );

  const focusable = await icons.evaluateAll(elements =>
    elements.some(element =>
      element.hasAttribute("tabindex")
    )
  );

  expect(focusable).toBe(false);
});