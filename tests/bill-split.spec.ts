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

test("money drops to whoever owes more and quick changes settle on the right totals", async ({
  page,
}) => {
  await page.goto("/id/bill-split");
  const preview = page.locator("#preview .canvas");
  const branzino = preview.getByRole("group", { name: /Branzino/ });
  const chips = preview.locator(".id-bill-chips > i");
  const amount = (name: string) => stub(page, name).locator("strong");
  await expect(stub(page, "Theo")).toBeVisible();
  await page.evaluate(() => {
    const layer = document.querySelector("#preview .id-bill-chips");
    if (!layer) throw new Error("Missing chips");
    new MutationObserver((changes) => {
      const added = changes.reduce((sum, { addedNodes }) => sum + addedNodes.length, 0);
      document.body.dataset.chips = `${Number(document.body.dataset.chips ?? 0) + added}`;
    }).observe(layer, { childList: true });
  });
  await branzino.getByRole("button", { name: "Theo" }).click();
  await expect(page.locator("body")).toHaveAttribute("data-chips", "1");
  await expect(amount("Theo")).toHaveText("$33.78");
  await expect(amount("Iris")).toHaveText("$24.79");
  for (const name of ["Theo", "Maya", "Maya"]) await branzino.getByRole("button", { name }).click();
  await expect(amount("Theo")).toHaveText("$16.78");
  await expect(amount("Maya")).toHaveText("$29.30");
  await expect(amount("Iris")).toHaveText("$41.79");
  await expect(chips).toHaveCount(0);
  await page.emulateMedia({ reducedMotion: "reduce" });
  const before = await page.locator("body").getAttribute("data-chips");
  await branzino.getByRole("button", { name: "Theo" }).click();
  await expect(amount("Theo")).toHaveText("$33.78");
  await expect(page.locator("body")).toHaveAttribute("data-chips", before ?? "");
});
