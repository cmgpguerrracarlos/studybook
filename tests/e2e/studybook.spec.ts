import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("navigates the curriculum and searches indexed chapter text", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /Learn the platform/i })).toBeVisible();
  await expect(page.getByText("23", { exact: true }).first()).toBeVisible();

  await page.getByRole("textbox", { name: "Search the studybook" }).fill("bulkification");
  await page.getByRole("button", { name: "Run search" }).click();
  await expect(page).toHaveURL(/\/search\?q=bulkification/);
  await expect(page.getByRole("link", { name: /Bulkification Patterns/ })).toBeVisible();

  await page.getByRole("link", { name: /Bulkification Patterns/ }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Bulkification Patterns" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Print page" })).toBeVisible();
});

test("persists bookmark and completion state", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => localStorage.removeItem("salesforce-studybook-static-state-v1"));
  await page.goto("/read/salesforce-platform-overview");
  await page.getByRole("button", { name: "Bookmark this chapter" }).click();
  await expect(page.getByRole("button", { name: "Remove bookmark" })).toBeVisible();
  await page.getByRole("checkbox", { name: "Mark chapter as read" }).click();
  await expect(page.getByRole("checkbox", { name: "Mark chapter as read" })).toBeChecked();

  await page.reload();
  await expect(page.getByRole("button", { name: "Remove bookmark" })).toBeVisible();
  await expect(page.getByRole("checkbox", { name: "Mark chapter as read" })).toBeChecked();
});

test("opens a printable page document", async ({ page }) => {
  await page.goto("/read/apex-runtime-and-types");
  const popupEvent = page.waitForEvent("popup");
  await page.getByRole("button", { name: "Print page" }).click();
  const popup = await popupEvent;
  await expect(popup.getByRole("heading", { name: "Apex Runtime and Type System" })).toBeVisible();
  await expect(popup.getByRole("heading", { name: "Official sources" })).toBeVisible();
});

test("has no automatically detectable WCAG A or AA violations", async ({ page }) => {
  for (const route of ["/", "/read/salesforce-platform-overview", "/search?q=security", "/settings"]) {
    await page.goto(route);
    await expect(page.locator("main")).not.toContainText("Opening the local library…");
    const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
    expect(result.violations, result.violations.map((violation) => `${violation.id}: ${violation.help}`).join("\n")).toEqual([]);
  }
});
