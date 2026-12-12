import { test, expect } from "@playwright/test";

test.describe("primary navigation", () => {
  const routes: Array<[string, string | RegExp]> = [
    ["/about", /^Meet /],
    ["/buy", /Buying a home/],
    ["/sell", /Selling your home/],
    ["/properties", /Find your next property/],
  ];

  for (const [href, heading] of routes) {
    test(`header link navigates to ${href}`, async ({ page }) => {
      await page.goto("/");
      await page.locator(`nav[aria-label="Primary"] a[href="${href}"]`).click();
      await expect(page).toHaveURL(href);
      await expect(page.getByRole("heading", { level: 1, name: heading })).toBeVisible();
    });
  }

  test("header contact link (utility nav) navigates to /contact", async ({ page }) => {
    await page.goto("/");
    await page.locator("header").getByRole("link", { name: "Contact", exact: true }).click();
    await expect(page).toHaveURL("/contact");
    await expect(
      page.getByRole("heading", { level: 1, name: /Let's talk about your real estate goals/ })
    ).toBeVisible();
  });
});

test.describe("mobile navigation", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("menu opens, lists links, closes on Escape", async ({ page }) => {
    await page.goto("/");
    const menuButton = page.locator('button[aria-controls="mobile-nav"]');
    await expect(menuButton).toHaveAttribute("aria-expanded", "false");

    await menuButton.click();
    await expect(menuButton).toHaveAttribute("aria-expanded", "true");
    const mobileNav = page.locator("#mobile-nav");
    await expect(mobileNav).toBeVisible();
    await expect(mobileNav.getByRole("link", { name: /properties/i })).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(menuButton).toHaveAttribute("aria-expanded", "false");
    await expect(mobileNav).toBeHidden();
  });

  test("menu closes after navigating to a link", async ({ page }) => {
    await page.goto("/");
    await page.locator('button[aria-controls="mobile-nav"]').click();
    await page.locator("#mobile-nav").getByRole("link", { name: /^about$/i }).click();
    await expect(page).toHaveURL("/about");
    await expect(page.locator("#mobile-nav")).toBeHidden();
  });
});
