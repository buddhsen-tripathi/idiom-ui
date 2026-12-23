import { expect, test } from "@playwright/test";
import { audit } from "./accessibility";

test("signature ink follows the pending action and resets with the example", async ({ page }) => {
  await page.goto("/id/signature-card");
  const panel = page.locator("#preview .canvas");
  const ink = panel.locator(".id-ink path[pathLength]");
  await expect(ink).toHaveAttribute("stroke-dashoffset", "1");
  await panel.getByRole("button", { name: "Sign", exact: true }).press("Enter");
  await expect(panel.getByRole("button", { name: "Signing…" })).toBeDisabled();
  await expect(ink).toHaveAttribute("stroke-dashoffset", "0");
  await expect(panel.getByRole("status")).toContainText("1 of 2");
  await expect(panel.locator(".id-mail")).toHaveAttribute("data-sealed", "false");
  await expect(panel.getByRole("status")).toContainText("2 of 2");
  await expect(panel.getByRole("button", { name: "Signed" })).toBeFocused();
  await expect(panel.locator(".id-seal")).toHaveCSS("opacity", "1");
  await panel.getByRole("button", { name: "Reset" }).click();
  await expect(panel.locator(".id-seal")).toHaveCSS("opacity", "0");
  await expect(ink).toHaveAttribute("stroke-dashoffset", "1");
  await expect(panel.getByRole("button", { name: "Sign", exact: true })).toBeEnabled();
});

test("switching reports preserves each selection and skips collapsed controls", async ({
  page,
}) => {
  await page.goto("/id/report-stack");
  const panel = page.locator("#preview .canvas");
  const visitors = panel.getByRole("button", { name: /^Visitors/ });
  const trials = panel.getByRole("button", { name: /^Trials/ });
  await panel.getByRole("button", { name: /^Mon .*Visitors/ }).click();
  await trials.press("Enter");
  await expect(visitors).toHaveAttribute("aria-expanded", "false");
  await visitors.press("Tab");
  await expect(trials).toBeFocused();
  await visitors.press("Space");
  await expect(panel.getByRole("button", { name: /^Mon .*Visitors/ })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await visitors.press("Enter");
  await expect(panel.locator('[aria-expanded="true"]')).toHaveCount(0);
});

test("drag to dock, cancel or float a project panel without losing its filter", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1480, height: 920 });
  await page.goto("/id/project-panel");
  const panel = page.locator("#preview .canvas");
  const search = panel.getByRole("searchbox");
  await search.fill("beta");
  const drag = async (offset: number) => {
    const grip = panel.getByText("Project files", { exact: true });
    await grip.hover();
    const rect = await grip.boundingBox();
    if (!rect) throw new Error("Missing file grip");
    await page.mouse.down();
    await page.mouse.move(rect.x + rect.width / 2 + offset, rect.y + rect.height / 2, { steps: 6 });
  };
  await drag(45);
  await expect(panel.getByText("Release to dock")).toBeVisible();
  await page.keyboard.press("Escape");
  await page.mouse.up();
  await expect(panel.getByRole("button", { name: "Dock" })).toBeVisible();
  await drag(50);
  await page.mouse.up();
  await expect(panel.getByRole("button", { name: "Float" })).toBeVisible();
  await panel.getByRole("button", { name: /Beta feedback/ }).click();
  await expect(panel.getByText(/Teams asked/)).toBeVisible();
  await drag(-65);
  await page.mouse.up();
  await expect(panel.getByRole("button", { name: "Dock" })).toBeVisible();
  await expect(search).toHaveValue("beta");
  await panel.getByRole("button", { name: /Beta feedback/ }).click();
  await expect(search).toBeHidden();
  await expect(panel.getByRole("button", { name: "Resources" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(search).toHaveValue("beta");
});

test("compact panels support reduced motion and keyboard docking", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 780 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const slug of ["project-panel", "report-stack", "signature-card"]) {
    await page.goto(`/id/${slug}`);
    const panel = page.locator("#preview .canvas");
    await expect(panel.locator(".id-panel")).toBeVisible();
    if (slug === "project-panel") {
      await panel.getByRole("button", { name: "Dock" }).press("Enter");
      await expect(panel.getByText(/Open the private beta/)).toBeVisible();
      await panel.getByRole("button", { name: "Float" }).press("Space");
      await panel.getByRole("searchbox").fill("nothing");
      await expect(panel.getByRole("status")).toHaveText("No files found");
    }
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
    await expect(panel.locator(".id-panel")).toHaveCSS("transition-duration", "0s");
    await audit(page);
  }
});
