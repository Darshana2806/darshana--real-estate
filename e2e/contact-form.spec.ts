import { test, expect } from "@playwright/test";
import { readFile } from "fs/promises";
import path from "path";

const LEADS_FILE = path.join(process.cwd(), ".data", "leads.jsonl");

async function lastLeadLine(): Promise<Record<string, unknown> | null> {
  try {
    const content = await readFile(LEADS_FILE, "utf-8");
    const lines = content.trim().split("\n").filter(Boolean);
    if (lines.length === 0) return null;
    return JSON.parse(lines[lines.length - 1]);
  } catch {
    return null;
  }
}

test.describe("contact form submission", () => {
  test("valid submission persists a lead record and shows success", async ({ page }) => {
    const before = await lastLeadLine();

    await page.goto("/contact");

    const uniqueEmail = `e2e-${Date.now()}@example.com`;
    await page.getByLabel("Full Name").fill("E2E Test User");
    await page.getByLabel("Email").fill(uniqueEmail);
    await page.getByLabel("Message", { exact: true }).fill("This is an automated end-to-end test submission.");
    await page.getByLabel(/i consent to being contacted/i).check();

    // Anti-bot heuristic requires the form to be open at least 1500ms before submit,
    // or the API silently fakes a success response without persisting anything.
    await page.waitForTimeout(1700);

    await page.getByRole("button", { name: /submit|send/i }).click();

    await expect(page.getByRole("status")).toContainText(/thank you/i);

    await expect
      .poll(async () => (await lastLeadLine())?.email, { timeout: 5000 })
      .toBe(uniqueEmail);

    const after = await lastLeadLine();
    expect(after?.email).toBe(uniqueEmail);
    expect(after?.fullName).toBe("E2E Test User");
    if (before) expect(after?.id).not.toBe(before.id);
  });

  test("submitting too quickly is silently rejected (anti-spam heuristic)", async ({ page }) => {
    await page.goto("/contact");

    const uniqueEmail = `e2e-toofast-${Date.now()}@example.com`;
    await page.getByLabel("Full Name").fill("Too Fast Bot");
    await page.getByLabel("Email").fill(uniqueEmail);
    await page.getByLabel("Message", { exact: true }).fill("Submitting immediately without waiting.");
    await page.getByLabel(/i consent to being contacted/i).check();

    // No wait this time — should trip the min-fill-time heuristic.
    await page.getByRole("button", { name: /submit|send/i }).click();

    // UI still reports success (by design, to give spam scripts no signal)...
    await expect(page.getByRole("status")).toContainText(/thank you/i);

    // ...but no record should actually be persisted for this email.
    await page.waitForTimeout(500);
    const record = await lastLeadLine();
    expect(record?.email).not.toBe(uniqueEmail);
  });

  test("empty required fields show inline validation errors", async ({ page }) => {
    await page.goto("/contact");
    await page.getByRole("button", { name: /submit|send/i }).click();

    await expect(page.getByText(/enter your full name/i)).toBeVisible();
    await expect(page.getByText(/enter a valid email address/i)).toBeVisible();
  });
});
