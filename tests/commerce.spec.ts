import { test, expect } from "@playwright/test";

const KEY = "shadshuddhi-cart-v1";

test.beforeEach(async ({ page }) => {
  await page.goto("/");

  await page.evaluate(key => {
    localStorage.removeItem(key);
  }, KEY);

  await page.reload();
});

test("Packet and Jar coexist in shopping bag", async ({ page }) => {
  const shop = page.locator("#quick-shop");

  await shop.getByRole("button", {
    name: "Zipper Packet"
  }).click();

  await shop.getByRole("button", {
    name: "Add to Bag"
  }).click();

  await shop.getByRole("button", {
    name: "Premium Jar"
  }).click();

  await shop.getByRole("button", {
    name: "Add to Bag"
  }).click();

  const items = await page.evaluate(key =>
    JSON.parse(localStorage.getItem(key) || "[]"),
    KEY
  );

  expect(items).toHaveLength(2);

  expect(items).toEqual(expect.arrayContaining([
    expect.objectContaining({
      packaging: "packet",
      quantity: 1
    }),
    expect.objectContaining({
      packaging: "jar",
      quantity: 1
    })
  ]));
});

test("Repeated additions merge matching cart items", async ({ page }) => {
  const shop = page.locator("#quick-shop");

  const add = shop.getByRole("button", {
    name: "Add to Bag"
  });

  await add.click();
  await add.click();

  const items = await page.evaluate(key =>
    JSON.parse(localStorage.getItem(key) || "[]"),
    KEY
  );

  expect(items).toHaveLength(1);
  expect(items[0].quantity).toBe(2);
});

test("Cart quantity cannot exceed twenty", async ({ page }) => {
  await page.evaluate(key => {
    localStorage.setItem(key, JSON.stringify([
      {
        packaging: "packet",
        pack: "single",
        quantity: 20
      }
    ]));
  }, KEY);

  await page.reload();

  await expect(
    page.locator("#quick-shop").getByRole("button", {
      name: "Add to Bag"
    })
  ).toBeDisabled();
});

test("Cart recovers from invalid stored JSON", async ({ page }) => {
  const errors: string[] = [];

  page.on("pageerror", error => {
    errors.push(error.message);
  });

  await page.evaluate(key => {
    localStorage.setItem(key, "{invalid-json");
  }, KEY);

  await page.reload();

  await expect(page.locator("#quick-shop")).toBeVisible();

  expect(errors).toEqual([]);
});

test("Shopping bag route is accessible", async ({ page }) => {
  const shop = page.locator("#quick-shop");

  await shop.getByRole("button", {
    name: "Add to Bag"
  }).click();

  await shop.getByRole("link", {
    name: "Shopping Bag দেখুন"
  }).click();

  await expect(page).toHaveURL(/\/cart$/);
  await expect(page.locator("main")).toBeVisible();
});

test("Checkout route renders without runtime errors", async ({ page }) => {
  const errors: string[] = [];

  page.on("pageerror", error => {
    errors.push(error.message);
  });

  const response = await page.goto(
    "/checkout?packaging=jar&pack=single&quantity=2"
  );

  expect(response?.ok()).toBeTruthy();

  await expect(page.locator("main")).toBeVisible();

  expect(errors).toEqual([]);
});