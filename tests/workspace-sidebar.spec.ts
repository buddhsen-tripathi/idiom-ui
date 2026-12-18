import { expect, test } from "@playwright/test";
import { audit } from "./accessibility";

test("sidebar transitions between albums and remembers each section without leaving the preview", async ({
  page,
}) => {
  await page.goto("/id/workspace-sidebar");
  const sidebar = page.getByRole("navigation", { name: "Photo workspace" });
  const sun = sidebar.locator("figure circle");
  const highlands = sidebar.getByRole("button", { name: /Highlands/ });
  await expect(sun).toHaveCSS("cx", "153px");
  await expect(sun).toHaveCSS("transition-duration", "0.7s");
  await highlands.press("Enter");
  await sidebar.getByRole("button", { name: /Blue hour/ }).press("Enter");
  await expect(sun).toHaveCSS("cx", "123px");
  await expect(sidebar.locator("figcaption")).toHaveText("Blue hour");
  await sidebar.getByRole("button", { name: "Shared", exact: true }).click();
  await sidebar.getByRole("button", { name: /Ada Park/ }).click();
  await sidebar.getByRole("button", { name: "My library" }).click();
  await expect(sidebar.locator("figcaption")).toHaveText("Blue hour");
  await sidebar.getByRole("button", { name: "Collapse sidebar" }).click();
  await expect(sidebar).toHaveCSS("width", "56px");
  await expect(highlands).toHaveCount(0);
  await sidebar.getByRole("button", { name: "Shared", exact: true }).press("Enter");
  await expect(sidebar.getByRole("button", { name: /Ada Park/ })).toHaveAttribute(
    "aria-current",
    "true",
  );
  await expect(page).toHaveURL(/\/id\/workspace-sidebar$/);
});

test("the compact sidebar supports reduced motion and keyboard navigation in dark mode", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 760 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/id/workspace-sidebar");
  await page.getByRole("button", { name: "Switch to dark mode" }).click();
  const sidebar = page.getByRole("navigation", { name: "Photo workspace" });
  const albums = sidebar.getByRole("button", { name: "Albums" });
  await albums.press("Space");
  await expect(albums).toHaveAttribute("aria-expanded", "false");
  await expect(sidebar.getByRole("button", { name: /Highlands/ })).toHaveCount(0);
  await albums.press("Space");
  await page.keyboard.press("Tab");
  await expect(sidebar.getByRole("button", { name: /Golden hour/ })).toBeFocused();
  await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");
  await expect(sidebar.locator("figcaption")).toHaveText("Highlands");
  await expect(sidebar.locator("figure circle")).toHaveCSS("transition-duration", "0s");
  expect(await sidebar.evaluate((el) => el.getAnimations({ subtree: true }).length)).toBe(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  await audit(page);
});
