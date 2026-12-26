import { expect, type Page, test } from "@playwright/test";
import { audit } from "./accessibility";

const stub = (page: Page, name: string) =>
  page.locator("#preview").getByRole("button", { name: new RegExp(`^${name} .+, request$`) });

async function pull(page: Page, name: string, distance: number) {
  const box = await stub(page, name).boundingBox();
  if (!box) throw new Error("Missing stub");
  await page.mouse.move(box.x + 20, box.y + 30);
  await page.mouse.down();
  await page.mouse.move(box.x + 24, box.y + 30 + distance, { steps: 8 });
  await page.mouse.up();
}

test("a stub tears after a long pull, springs back after a short one, and can be put back", async ({
  page,
}) => {
  await page.goto("/id/bill-split");
  await stub(page, "Theo").scrollIntoViewIfNeeded();
  await pull(page, "Theo", 25);
  await expect(stub(page, "Theo")).toHaveAttribute("aria-pressed", "false");
  await pull(page, "Theo", 70);
  await expect(stub(page, "Theo")).toHaveAttribute("aria-pressed", "true");
  await stub(page, "Theo").click();
  await expect(stub(page, "Theo")).toHaveAttribute("aria-pressed", "false");
  await stub(page, "Maya").focus();
  await page.keyboard.press("Enter");
  await expect(stub(page, "Maya")).toHaveAttribute("aria-pressed", "true");
});

test("the receipt fits a phone in both themes with reduced motion", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/id/bill-split");
  const preview = page.locator("#preview .canvas");
  await preview.getByRole("button", { name: /^Request \$[\d.]+$/ }).click();
  await expect(preview.getByRole("button", { name: "Undo" })).toBeVisible();
  await audit(page);
  await page.getByRole("button", { name: "Switch to dark mode" }).click();
  await audit(page);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});
