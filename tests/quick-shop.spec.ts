import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");

  await page.evaluate(() => {
    localStorage.removeItem("shadshuddhi-cart-v1");
  });

  await page.reload();
});

test("Quick Shop renders both packaging options", async ({ page }) => {
  const shop = page.locator("#quick-shop");

  await expect(shop).toBeVisible();

  await expect(
    shop.getByRole("button", { name: "Zipper Packet" })
  ).toBeVisible();

  await expect(
    shop.getByRole("button", { name: "Premium Jar" })
  ).toBeVisible();
});

test("Customer can select jar and change quantity", async ({ page }) => {
  const shop = page.locator("#quick-shop");

  const jar = shop.getByRole("button", {
    name: "Premium Jar"
  });

  await jar.click();

  await expect(jar).toHaveAttribute(
    "aria-pressed", "true"
  );

  await shop.getByRole("button", {
    name: "পরিমাণ বাড়ান"
  }).click();

  await expect(shop.locator("output")).toHaveText("2");

  await shop.getByRole("button", {
    name: "পরিমাণ কমান"
  }).click();

  await expect(shop.locator("output")).toHaveText("1");
});

test("Add to Bag persists after refresh", async ({ page }) => {
  const shop = page.locator("#quick-shop");

  await shop.getByRole("button", {
    name: "Premium Jar"
  }).click();

  await shop.getByRole("button", {
    name: "Add to Bag"
  }).click();

  await expect(
    shop.getByRole("status").filter({
      hasText: "Shopping Bag-এ যোগ হয়েছে।"
    })
  ).toBeVisible();

  await page.reload();

  const cart = await page.evaluate(() =>
    JSON.parse(
      localStorage.getItem("shadshuddhi-cart-v1") || "[]"
    )
  );

  expect(cart).toEqual(
    expect.arrayContaining([
      expect.objectContaining({
        packaging: "jar",
        pack: "single",
        quantity: 1
      })
    ])
  );
});

test("Quantity cannot go below one", async ({ page }) => {
  const shop = page.locator("#quick-shop");

  await expect(
    shop.getByRole("button", {
      name: "পরিমাণ কমান"
    })
  ).toBeDisabled();

  await expect(shop.locator("output")).toHaveText("1");
});