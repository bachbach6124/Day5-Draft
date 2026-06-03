import { expect, test } from "@playwright/test";

test.describe("SmartBus UI accessibility smoke", () => {
  test("form controls are labelled and links are reachable", async ({ page }) => {
    await page.goto("/");

    await expect(page.getByLabel("Từ")).toBeVisible();
    await expect(page.getByLabel("Đến")).toBeVisible();
    await expect(page.getByLabel("Ngày đi")).toBeVisible();
    await expect(page.getByRole("button", { name: "Tìm vé phù hợp" })).toBeVisible();

    await page.getByRole("button", { name: "Tìm vé phù hợp" }).click();
    await expect(page.getByTestId("maps-link").first()).toBeVisible();
    await expect(page.getByTestId("booking-link").first()).toBeVisible();
  });

  test("mobile viewport has no horizontal overflow", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/");
    await page.getByRole("button", { name: "Tìm vé phù hợp" }).click();

    await expect(page.getByTestId("ticket-card").first()).toBeVisible();

    const hasOverflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    expect(hasOverflow).toBe(false);
  });
});
