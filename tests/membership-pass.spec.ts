import { expect, test } from "@playwright/test";
import { audit } from "./accessibility";

const matrix = (transform: string) => transform.match(/-?[\d.]+/g)?.map(Number) ?? [];

test("the pass follows a drag, can be caught mid-swing and settles", async ({ page }) => {
  await page.goto("/id/membership-pass");
  const panel = page.locator("#preview .id-pass");
  const pivot = panel.locator(".id-pass-pivot");
  const offset = async () =>
    matrix(await pivot.evaluate((el) => getComputedStyle(el).transform))[4] ?? 0;
  await pivot.scrollIntoViewIfNeeded();
  const box = await panel.boundingBox();
  if (!box) throw new Error("Missing pass");
  const x = box.x + box.width / 2;
  const y = box.y + 280;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + 100, y - 20, { steps: 6 });
  await expect.poll(offset).toBeGreaterThan(40);
  await page.mouse.up();
  await expect.poll(offset, { intervals: [16] }).toBeLessThan(-10);
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + 170, y, { steps: 6 });
  await expect.poll(offset).toBeGreaterThan(30);
  await page.mouse.up();
  await expect(panel.getByRole("button", { name: "Details" })).toHaveAttribute(
    "aria-pressed",
    "false",
  );
  await expect.poll(offset, { timeout: 15_000 }).toBe(0);
});

test("check-ins punch holes, the back opens and a finished pass renews", async ({ page }) => {
  await page.goto("/id/membership-pass");
  const panel = page.locator("#preview .id-pass");
  const front = panel.locator(".id-pass-face").first();
  const status = panel.getByRole("status");
  const cutouts = () =>
    front.evaluate((el) => getComputedStyle(el).maskImage.split("radial-gradient").length - 1);
  const before = await cutouts();
  await panel.getByRole("button", { name: "Check in" }).press("Enter");
  await expect(status).toHaveText("3 of 10 visits left");
  expect(await cutouts()).toBe(before + 1);
  await panel.getByText("Alex Lee").click();
  await expect(panel.getByText("June 30, 2027")).toBeVisible();
  await expect(front).toHaveAttribute("inert", "");
  await panel.getByRole("button", { name: "Details" }).press("Space");
  await expect(front).not.toHaveAttribute("inert");
  for (const left of ["2 of", "1 of", "All visits used"]) {
    await panel.getByRole("button", { name: "Check in" }).press("Enter");
    await expect(status).toContainText(left);
  }
  await expect(panel.getByRole("button", { name: "Details" })).toBeFocused();
  await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");
  await expect(status).toHaveText("10 of 10 visits left");
  await audit(page);
});

test("renewing during a drag lets go of the pass", async ({ page }) => {
  await page.goto("/id/membership-pass");
  const panel = page.locator("#preview .id-pass");
  const stage = panel.locator(".id-pass-stage");
  for (const left of ["3 of", "2 of", "1 of", "All visits used"]) {
    await panel.getByRole("button", { name: "Check in" }).press("Enter");
    await expect(panel.getByRole("status")).toContainText(left);
  }
  const box = await stage.boundingBox();
  if (!box) throw new Error("Missing pass");
  const x = box.x + box.width / 2;
  await page.mouse.move(x, box.y + 250);
  await page.mouse.down();
  await page.mouse.move(x + 60, box.y + 250, { steps: 4 });
  await expect(stage).toHaveAttribute("data-held", "");
  await panel.getByRole("button", { name: "Renew" }).press("Enter");
  await expect(panel.getByRole("status")).toHaveText("10 of 10 visits left");
  await expect(stage).not.toHaveAttribute("data-held");
  await page.mouse.up();
});

test.describe("compact passes", () => {
  test.use({ hasTouch: true, viewport: { width: 320, height: 800 }, reducedMotion: "reduce" });
  test("the pass works without motion on a phone in dark mode", async ({ page }) => {
    await page.goto("/id/membership-pass");
    await page.getByRole("button", { name: /Switch to dark/ }).click();
    const panel = page.locator("#preview .id-pass");
    const pivot = panel.locator(".id-pass-pivot");
    const resting = await pivot.getAttribute("style");
    await panel.getByRole("button", { name: "Check in" }).tap();
    await expect(panel.getByRole("status")).toHaveText("3 of 10 visits left");
    expect(await pivot.getAttribute("style")).toBe(resting);
    await panel.getByText("Alex Lee").tap();
    await expect(panel.getByText("June 30, 2027")).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
    await audit(page);
  });
});
