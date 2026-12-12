import { expect, test } from "@playwright/test";

test.describe("Sentence builder app", () => {
  test("clicking the project opens its overview", async ({ page }) => {
    await page.goto("/");

    await page
      .getByRole("button", {
        name: /Sentence builder Soundboard\/Sentence builder app to help non verbal autisic children communicate/,
      })
      .click();

    await expect(page.getByRole("heading", { name: "Sentence builder", level: 2 })).toBeVisible();
    await expect(page.getByRole("button", { name: "Overview" })).toBeVisible();
  });
});
