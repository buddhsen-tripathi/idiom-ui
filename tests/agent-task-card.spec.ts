import { expect, test } from "@playwright/test";
import { audit } from "./accessibility";

test("agent handoffs continue while folded and the run can pause, resume and replay", async ({
  page,
}) => {
  await page.clock.install();
  await page.goto("/id/agent-task-card");
  const card = page.locator("#preview .id-agent");
  const toggle = card.getByRole("button", { name: "Release brief" });
  const menu = card.getByRole("button", { name: "Task actions" });
  const status = card.getByRole("status");
  await toggle.press("Enter");
  await expect(card.getByRole("listitem")).toHaveCount(4);
  await expect(status).toHaveText("Review merged changes, running");
  await toggle.press("Space");
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await page.clock.runFor(6100);
  await expect(status).toHaveText("Draft release notes, running");
  await toggle.press("Enter");
  await expect(card.getByText("Too long. Shortening the draft")).toBeVisible();
  await menu.press("Enter");
  await page.getByRole("menuitem", { name: "Pause task" }).press("Enter");
  await expect(menu).toBeFocused();
  await page.clock.runFor(12000);
  await expect(status).toHaveText("Draft release notes, paused");
  await menu.click();
  await page.getByRole("menuitem", { name: "Resume task" }).click();
  await page.clock.runFor(11000);
  await expect(status).toHaveText("Complete");
  await expect(toggle).toHaveAccessibleDescription("100%");
  await menu.click();
  await page.getByRole("menuitem", { name: "Run again" }).click();
  await expect(status).toHaveText("Review merged changes, running");
});

test("the open task fits a narrow screen in both themes with reduced motion", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/id/agent-task-card");
  const card = page.locator("#preview .id-agent");
  await card.getByRole("button", { name: "Release brief" }).click();
  for (const theme of ["light", "dark"]) {
    if (theme === "dark") await page.getByRole("button", { name: "Switch to dark mode" }).click();
    await audit(page);
    expect(await card.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true);
    expect(await card.evaluate((el) => el.getAnimations({ subtree: true }).length)).toBe(0);
  }
});
