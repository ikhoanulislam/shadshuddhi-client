import { test, expect } from "@playwright/test";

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

const widths = [320, 360, 390, 414, 768, 1024, 1440];

for (const route of routes) {
  for (const width of widths) {
    test(`${route} responsive at ${width}px`, async ({ page }) => {
      await page.setViewportSize({
        width,
        height: 900
      });

      const response = await page.goto(route);

      expect(response?.ok()).toBeTruthy();

      await expect(page.locator("main")).toBeVisible();

      await page.evaluate(async () => {
        await document.fonts.ready;
      });

      await expect.poll(async () => {
        return page.evaluate(() =>
          document.documentElement.scrollWidth -
          document.documentElement.clientWidth
        );
      }).toBeLessThanOrEqual(1);
    });
  }
}

test("Mobile order bar links to Quick Shop", async ({ page }) => {
  await page.setViewportSize({
    width: 390,
    height: 844
  });

  await page.goto("/");

  const bar = page.getByRole("complementary", {
    name: "দ্রুত প্যাকেজিং নির্বাচন"
  });

  await expect(bar).toBeVisible();

  await bar.getByRole("link").click();

  await expect(page).toHaveURL(/#quick-shop$/);
  await expect(page.locator("#quick-shop")).toBeInViewport();
  await expect(bar).toHaveCount(0);
});

test("Desktop does not show mobile order bar", async ({ page }) => {
  await page.setViewportSize({
    width: 1440,
    height: 900
  });

  await page.goto("/");

  await expect(
    page.getByRole("complementary", {
      name: "দ্রুত প্যাকেজিং নির্বাচন"
    })
  ).not.toBeVisible();
});

test("Checkout has no mobile order bar", async ({ page }) => {
  await page.setViewportSize({
    width: 390,
    height: 844
  });

  await page.goto("/checkout");

  await expect(
    page.getByRole("complementary", {
      name: "দ্রুত প্যাকেজিং নির্বাচন"
    })
  ).toHaveCount(0);
});