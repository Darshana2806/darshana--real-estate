import { test, expect } from "@playwright/test";

test.describe("property filtering", () => {
  test("filtering by property type narrows the grid and updates the count", async ({ page }) => {
    await page.goto("/properties");
    // The Suspense fallback shares markup/text with the hydrated component (by
    // design, to avoid layout shift) — wait for a real control so we're not
    // racing the swap between fallback and hydrated content.
    await page.getByLabel("Property Type").waitFor();

    const resultRow = page.locator("text=/\\d+ (property|properties) found/");
    await expect(resultRow).toBeVisible();
    const initialText = await resultRow.textContent();
    const initialCount = Number(initialText?.match(/\d+/)?.[0]);
    expect(initialCount).toBeGreaterThan(0);

    await page.getByLabel("Property Type").selectOption("Condominium");

    await expect(resultRow).toHaveText(/\d+ (property|properties) found/);
    const filteredText = await resultRow.textContent();
    const filteredCount = Number(filteredText?.match(/\d+/)?.[0]);
    expect(filteredCount).toBeLessThanOrEqual(initialCount);

    const cards = page.locator('[class*="grid"] > a, [class*="grid"] [class*="card"]');
    if (filteredCount > 0) {
      await expect(cards.first()).toBeVisible();
    } else {
      await expect(page.getByText(/no properties match your search/i)).toBeVisible();
    }
  });

  test("min price filter excludes cheaper listings", async ({ page }) => {
    await page.goto("/properties");
    await page.getByLabel("Min Price").fill("5000000");

    const resultRow = page.locator("text=/\\d+ (property|properties) found/");
    await expect(resultRow).toBeVisible();
    const text = await resultRow.textContent();
    const count = Number(text?.match(/\d+/)?.[0]);
    // Demo fixtures are well under $5M, so an aggressive min price should zero out results
    expect(count).toBe(0);
    await expect(page.getByText(/no properties match your search/i)).toBeVisible();
  });

  test("reset filters restores the full, unfiltered list", async ({ page }) => {
    await page.goto("/properties");
    await page.getByLabel("Property Type").waitFor();
    const resultRow = page.locator("text=/\\d+ (property|properties) found/");
    const initialText = await resultRow.textContent();

    await page.getByLabel("Min Price").fill("5000000");
    await expect(resultRow).toHaveText(/0 propert/);

    await page.getByRole("button", { name: /reset filters/i }).click();
    await expect(resultRow).toHaveText(initialText!);
  });
});
