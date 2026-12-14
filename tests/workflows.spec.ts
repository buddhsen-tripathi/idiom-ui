import { expect, test } from "@playwright/test";
import { audit } from "./accessibility";

test("parallel tasks keep finished checks while retrying and can stop mid-run", async ({
  page,
}) => {
  await page.clock.install();
  await page.goto("/id/parallel-run");
  const panel = page.locator("#preview .canvas");
  await panel.getByText("Bundle size", { exact: true }).click();
  await expect(panel.getByText("Artifact download timed out")).toBeVisible();
  await panel.getByRole("button", { name: "Retry Bundle size" }).press("Enter");
  await expect(panel.getByRole("status")).toHaveText("1 working");
  await expect(panel.locator(".id-signal")).toHaveCount(1);
  await expect(panel.locator("g[data-state=complete]")).toHaveCount(2);
  await expect(panel.getByText("96 tests passed")).toBeVisible();
  await page.clock.runFor(2100);
  await expect(panel.getByRole("status")).toHaveText("Complete");
  await panel.getByRole("button", { name: "Run again" }).click();
  await expect(panel.getByRole("status")).toHaveText("3 working");
  await expect(panel.locator(".id-signal")).toHaveCount(3);
  await page.clock.runFor(2100);
  await panel.getByRole("button", { name: "Stop run" }).press("Enter");
  await page.clock.runFor(6500);
  await expect(panel.getByRole("status")).toHaveText("Stopped");
  await expect(panel.locator(".id-signal")).toHaveCount(0);
  await expect(panel.getByText(/1 of 3 done/)).toBeVisible();
});

test("heatmap has one tab stop, date previews, and keyboard source inspection", async ({
  page,
}) => {
  await page.goto("/id/activity-heatmap");
  const panel = page.locator("#preview .canvas");
  const days = panel.getByRole("group", { name: "Engineering" });
  const first = days.getByRole("button").first();
  const last = days.getByRole("button").last();
  await expect(days.locator('[tabindex="0"]')).toHaveCount(1);
  const terrain = panel.getByRole("radio", { name: "Terrain" });
  await expect(terrain).toBeChecked();
  await days.getByRole("button").nth(1).hover();
  await expect(panel.getByRole("status")).toContainText("Aug 4");
  await terrain.press("ArrowLeft");
  await expect(panel.getByRole("radio", { name: "Grid" })).toBeChecked();
  await first.hover();
  await expect(panel.getByRole("status")).toContainText("Aug 3");
  await expect(last).toHaveAttribute("aria-pressed", "true");
  await last.press("Home");
  await expect(first).toBeFocused();
  await first.press("ArrowRight");
  await expect(days.getByRole("button").nth(7)).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await expect(panel.getByRole("status")).toContainText("Aug 11");
  await terrain.click();
  await expect(days.getByRole("button").nth(8)).toHaveAttribute("aria-pressed", "true");
  await panel.getByText("Selected day by source").click();
  await expect(panel.getByText("Commits")).toBeVisible();
  await audit(page);
});

test("checklist keeps completion and assignment when groups are collapsed", async ({ page }) => {
  await page.goto("/id/task-checklist");
  const panel = page.locator("#preview .canvas");
  const task = panel.getByRole("checkbox", { name: "Review changelog" });
  await task.press("Space");
  await expect(panel.getByRole("status")).toHaveText("2 of 5 done");
  await panel.getByText("Before launch").click();
  await expect(task).toBeHidden();
  await panel.getByText("After launch").click();
  await panel.getByRole("checkbox", { name: "Check latency" }).check();
  await panel.getByText("Before launch").click();
  await expect(task).toBeChecked();
  await expect(panel.getByRole("status")).toHaveText("3 of 5 done");
  const field = panel.getByRole("textbox", { name: "New task for After launch" });
  await field.fill("Verify production");
  await field.press("Enter");
  await expect(field).toBeFocused();
  await expect(panel.getByRole("checkbox", { name: "Verify production" })).toBeVisible();
  await expect(panel.getByRole("status")).toHaveText("3 of 6 done");
});

test("role changes can be discarded or saved without touching the owner", async ({
  page,
  request,
}) => {
  await page.goto("/id/member-access");
  const panel = page.locator("#preview .canvas");
  const role = panel.getByRole("button", { name: /Role for Alex/ });
  await expect(panel.getByRole("button", { name: /Role for Sana/ })).toHaveCount(0);
  await role.press("ArrowDown");
  await page.getByRole("menuitem", { name: "Viewer" }).click();
  await panel.getByRole("button", { name: "Discard" }).click();
  await expect(role).toHaveText("Editor");
  await role.click();
  await page.getByRole("menuitem", { name: "Admin" }).click();
  await panel.getByRole("button", { name: "Save" }).press("Enter");
  await expect(panel.getByRole("status")).toHaveText("Saved");
  await expect(role).toHaveText("Admin");
  const item = await (await request.get("/r/id/member-access.json")).json();
  expect(item.files.map((f: { path: string }) => f.path)).toEqual(
    expect.arrayContaining(["registry/id/dropdown.tsx", "registry/lib/scope.tsx"]),
  );
});

test("deployment status multiselect remains open and restores trigger focus", async ({ page }) => {
  await page.goto("/vc/status-filter");
  const panel = page.locator("#preview .canvas");
  const trigger = panel.getByRole("button", { name: /Status/ });
  await trigger.press("ArrowDown");
  const ready = page.getByRole("menuitemcheckbox", { name: "Ready" });
  await expect(ready).toBeFocused();
  await ready.press("Space");
  await expect(ready).toHaveAttribute("aria-checked", "false");
  await expect(panel.getByText("api / main")).toHaveCount(0);
  await page.getByRole("menuitem", { name: "Select all" }).click();
  await expect(panel.getByRole("status")).toHaveText("5 deployments");
  await page.getByRole("menuitem", { name: "Clear all" }).click();
  await expect(panel.getByText("Choose a status to show deployments.")).toBeVisible();
  await audit(page);
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
});

test("new workflow previews fit mobile in both themes with reduced motion", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const route of [
    "id/task-checklist",
    "id/parallel-run",
    "id/activity-heatmap",
    "id/member-access",
    "vc/status-filter",
  ]) {
    await page.goto(`/${route}`);
    const canvas = page.locator("#preview .canvas");
    await expect(canvas.locator("button,input").first()).toBeVisible();
    for (const mode of ["dark", "light"]) {
      await page.getByRole("button", { name: `Switch to ${mode} mode` }).click();
      await expect.poll(() => canvas.evaluate((el) => el.scrollWidth - el.clientWidth)).toBe(0);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
    }
  }
});
