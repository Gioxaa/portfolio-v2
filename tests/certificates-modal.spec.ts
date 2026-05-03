import { expect, test } from "@playwright/test";

test("certificate cards open an accessible focus-trapped dialog", async ({ page }) => {
  await page.goto("/");
  await page.waitForLoadState("networkidle");

  const trigger = page.getByRole("button", { name: /open certificate details for/i }).first();
  await expect(trigger).toBeVisible();
  await trigger.scrollIntoViewIfNeeded();

  await trigger.focus();
  await expect(trigger).toBeFocused();

  await trigger.click();
  await expect(page.locator('[role="dialog"]')).toBeVisible();

  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(page.getByRole("button", { name: /close certificate details/i })).toBeFocused();

  await page.keyboard.press("Tab");
  const focusedInsideDialog = await page.evaluate(() => {
    const dialog = document.querySelector('[role="dialog"]');
    return dialog?.contains(document.activeElement) ?? false;
  });
  expect(focusedInsideDialog).toBe(true);

  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  const focusedAfterClose = await page.evaluate(
    (accessibleName) => document.activeElement?.getAttribute("aria-label") === accessibleName,
    await trigger.getAttribute("aria-label")
  );
  expect(focusedAfterClose).toBe(true);
});
