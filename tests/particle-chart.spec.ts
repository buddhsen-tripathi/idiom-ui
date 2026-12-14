import { expect, test } from "@playwright/test";
import { audit } from "./accessibility";

test("range changes animate, recover from interruption and keep the chart keyboard accessible", async ({
  page,
}) => {
  await page.goto("/id/particle-chart");
  const panel = page.locator("#preview .id-panel");
  const slider = panel.getByRole("slider");
  const canvas = panel.locator("canvas");
  const focus = panel.getByRole("button", { name: "Since deploy" });
  await panel.getByRole("button", { name: /Index added/ }).press("Enter");
  await focus.press("Enter");
  await expect(canvas).toHaveCSS("opacity", "1");
  expect(
    await canvas.evaluate((el: HTMLCanvasElement) =>
      el
        .getContext("2d")
        ?.getImageData(0, 0, el.width, el.height)
        .data.some((value) => value > 0),
    ),
  ).toBe(true);
  await panel.getByRole("button", { name: "All data" }).click();
  await focus.click();
  await expect(canvas).toHaveCSS("opacity", "0");
  await expect(panel.getByText("Oct 13 – Oct 30")).toBeVisible();
  await expect(slider).toHaveAttribute("max", "17");
  await expect(slider).toHaveAttribute("aria-valuetext", "Oct 20, 267 ms, Index added");
  await focus.press("Tab");
  await expect(slider).toBeFocused();
  await slider.press("Home");
  await expect(panel.getByText("Oct 13 · Version 2.4 deployed")).toBeVisible();
  await slider.press("ArrowRight");
  await expect(slider).toHaveAttribute("aria-valuetext", "Oct 14, 324 ms");
  await slider.press("End");
  await slider.hover({ position: { x: 2, y: 100 } });
  await expect(panel.getByText("Oct 13 · Version 2.4 deployed")).toBeVisible();
  await focus.hover();
  await expect(slider).toHaveAttribute("aria-valuetext", "Oct 30, 184 ms");
  await audit(page);
});

test.describe("compact charts", () => {
  test.use({ hasTouch: true, viewport: { width: 320, height: 800 }, reducedMotion: "reduce" });
  test("tapping events and zooming works without a particle frame", async ({ page }) => {
    await page.goto("/id/particle-chart");
    await page.getByRole("button", { name: /Switch to dark/ }).click();
    const panel = page.locator("#preview .id-panel");
    await panel.getByRole("button", { name: /Cache enabled/ }).tap();
    await panel.getByRole("button", { name: "Since deploy" }).tap();
    await expect(panel.getByText("Oct 26 · Cache enabled")).toBeVisible();
    await expect(panel.locator("canvas")).not.toHaveAttribute("width", /.+/);
    await expect(panel.getByRole("slider")).toHaveAttribute("max", "17");
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
    await audit(page);
  });
});
