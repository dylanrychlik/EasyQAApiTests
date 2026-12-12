import { expect, test } from "@playwright/test";

test.describe("Sentence builder test cases", () => {
  test("project overview shows at least 10,000 test cases", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: /^Sentence builder/ }).click();

    await expect(page.getByRole("heading", { name: "Sentence builder", level: 2 })).toBeVisible();

    const testCaseMetric = page.getByText("Test Cases", { exact: true }).last().locator("..");
    const countText = await testCaseMetric.getByText(/^\d[\d,]*$/).innerText();

    expect(Number(countText.replace(/,/g, ""))).toBeGreaterThanOrEqual(10_000);
  });
});
