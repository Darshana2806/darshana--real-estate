import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const ROUTES: Array<[string, string]> = [
  ["home", "/"],
  ["about", "/about"],
  ["buy", "/buy"],
  ["sell", "/sell"],
  ["properties", "/properties"],
  ["property-detail", "/properties/demo-hillside-retreat"],
  ["transactions", "/transactions"],
  ["transaction-detail", "/transactions/demo-sold-hillside"],
  ["testimonials", "/testimonials"],
  ["faq", "/faq"],
  ["contact", "/contact"],
];

test.describe("accessibility (WCAG 2.1 A/AA, axe-core)", () => {
  // Scroll-reveal entrance animations are opacity-based; scanning mid-transition
  // can read as a transient contrast failure. Reduced-motion emulation (which
  // the site's global CSS already honors by zeroing transition durations)
  // gives axe a stable, final-state DOM to evaluate — representative of what
  // reduced-motion users see, and avoids flaking on animation timing.
  test.use({ reducedMotion: "reduce" });

  for (const [name, path] of ROUTES) {
    test(`${name} (${path}) has no violations`, async ({ page }) => {
      await page.goto(path);
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();

      const summary = results.violations.map(
        (v) => `${v.id} (${v.impact}, ${v.nodes.length}x): ${v.help}\n  ${v.nodes
          .map((n) => n.target.join(" "))
          .join("\n  ")}`
      );

      expect(summary, summary.join("\n\n")).toEqual([]);
    });
  }

  test("mobile nav panel (open) has no violations", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await page.locator('button[aria-controls="mobile-nav"]').click();
    await expect(page.locator("#mobile-nav")).toBeVisible();

    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();

    const summary = results.violations.map(
      (v) => `${v.id} (${v.impact}, ${v.nodes.length}x): ${v.help}\n  ${v.nodes
        .map((n) => n.target.join(" "))
        .join("\n  ")}`
    );

    expect(summary, summary.join("\n\n")).toEqual([]);
  });
});
