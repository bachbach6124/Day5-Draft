import { expect, test } from "@playwright/test";

async function submitSearch(page: import("@playwright/test").Page) {
  await page.getByTestId("search-submit").click();
}

test.describe("SmartBus AI core paths", () => {
  test("happy path shows three ranked tickets", async ({ page }) => {
    await page.goto("/");
    await submitSearch(page);

    await expect(page.getByTestId("ticket-card")).toHaveCount(3);
    await expect(page.getByTestId("happy-status")).toBeVisible();
    await expect(page.getByText("Queen Cafe VIP")).toBeVisible();
  });

  test("correction path re-ranks when priority changes", async ({ page }) => {
    await page.goto("/");
    await page.getByTestId("priority-price").click();
    await submitSearch(page);

    await expect(page.getByTestId("ticket-card").first()).toContainText("Sao Viet Express");

    await page.getByTestId("priority-pickup_distance").click();
    await expect(page.getByTestId("ticket-card").first()).toContainText("Queen Cafe VIP");
  });

  test("low-confidence path warns when only one far pickup remains", async ({ page }) => {
    await page.goto("/");
    await page.getByTestId("to-city").fill("Huế");
    await submitSearch(page);

    await expect(page.getByTestId("low-confidence-warning")).toContainText("Chỉ còn 1 lựa chọn");
    await expect(page.getByTestId("ticket-card")).toHaveCount(1);
  });

  test("failure path suggests nearby dates", async ({ page }) => {
    await page.goto("/");
    await page.getByTestId("to-city").fill("Nha Trang");
    await page.getByTestId("date-input").fill("2026-06-06");
    await submitSearch(page);

    await expect(page.getByTestId("failure-panel")).toBeVisible();
    await expect(page.getByTestId("suggested-date")).toContainText("2026-06-07");
  });

  test("NER ambiguity asks before ranking Thanh Phong", async ({ page }) => {
    await page.goto("/");
    await page.getByTestId("pickup-text").fill("Giáo xứ Thanh Phong");
    await submitSearch(page);

    await expect(page.getByTestId("clarification-panel")).toBeVisible();
    await expect(page.getByText("Đó là điểm đón")).toBeVisible();

    await page.getByTestId("clarify-pickup").click();
    await expect(page.getByTestId("ticket-card")).toHaveCount(3);
    await expect(page.getByTestId("low-confidence-warning")).toContainText("địa danh");
  });
});
