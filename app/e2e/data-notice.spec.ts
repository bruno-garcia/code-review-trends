import { test, expect } from "@playwright/test";

test.describe("Data reliability notice", () => {
  test("banner links to the data gaps explanation", async ({ page }) => {
    await page.goto("/");
    const banner = page.getByTestId("data-notice-banner");
    await expect(banner).toBeVisible();
    await banner.getByRole("link", { name: "Learn more" }).click();
    await expect(page).toHaveURL("/about#data-gaps");
    await expect(page.getByTestId("data-gap-2026")).toBeVisible();
  });
});
