import { test, expect } from "@playwright/test";

test("Homepage has brand metadata", async ({ page }) => {
  await page.goto("/");

  await expect(page).toHaveTitle(/ShadShuddhi/i);

  const description = page.locator(
    'meta[name="description"]'
  );

  await expect(description).toHaveCount(1);

  await expect(description).toHaveAttribute(
    "content",
    /Energy Snack/i
  );
});

test("Homepage declares Bangla language", async ({ page }) => {
  await page.goto("/");

  await expect(page.locator("html")).toHaveAttribute(
    "lang",
    /^bn(?:-BD)?$/
  );
});

test("Pre-launch website is noindex", async ({ page }) => {
  await page.goto("/");

  await expect(
    page.locator('meta[name="robots"]')
  ).toHaveAttribute("content", /noindex/);
});

test("Robots endpoint is available", async ({ request }) => {
  const response = await request.get("/robots.txt");

  expect(response.ok()).toBeTruthy();

  expect(await response.text()).toContain(
    "User-Agent:"
  );
});

test("Sitemap endpoint is available", async ({ request }) => {
  const response = await request.get("/sitemap.xml");

  expect(response.ok()).toBeTruthy();

  const body = await response.text();

  expect(body).toContain("urlset");
  expect(body).not.toContain("/checkout");
  expect(body).not.toContain("/cart");
});

test("Homepage has one primary heading", async ({ page }) => {
  await page.goto("/");

  await expect(page.locator("main h1")).toHaveCount(1);
});