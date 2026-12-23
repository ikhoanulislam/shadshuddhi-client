import { test, expect } from "@playwright/test";

test("Lifestyle campaign renders three moments", async ({ page }) => {
  await page.goto("/");

  const campaign = page.locator("#shop");

  await expect(campaign).toHaveCount(1);
  await expect(campaign.locator("article")).toHaveCount(3);

  await expect(
    campaign.getByRole("heading", {
      name: "পড়াশোনার ফাঁকে"
    })
  ).toBeVisible();

  await expect(
    campaign.getByRole("heading", {
      name: "কাজের বিরতিতে"
    })
  ).toBeVisible();

  await expect(
    campaign.getByRole("heading", {
      name: "বিকেলের আড্ডায়"
    })
  ).toBeVisible();
});

test("Lifestyle CTA points to order section", async ({ page }) => {
  await page.goto("/");

  const cta = page.locator("#shop").getByRole("link", {
    name: "Energy Snack বেছে নিন"
  });

  await expect(cta).toHaveAttribute("href", "/#order");
  await expect(page.locator("#order")).toHaveCount(1);

  await cta.click();

  await expect(page).toHaveURL(/#order$/);
});