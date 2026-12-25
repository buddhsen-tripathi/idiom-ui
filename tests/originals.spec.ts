import { expect, test } from "@playwright/test";
import { audit } from "./accessibility";

test("root and logo open the docs dashboard without an extra history entry", async ({ page }) => {
  await page.goto("/id/button/usage");
  await page.goto("/?ref=docs#/");
  await expect(page).toHaveURL("/id/overview?ref=docs");
  await expect(page.getByRole("navigation", { name: "Documentation" })).toBeVisible();
  await page.goBack();
  await expect(page).toHaveURL("/id/button/usage");
  await page.getByRole("link", { name: "idiom", exact: true }).press("Enter");
  await expect(page).toHaveURL("/id/overview");
  await page.goBack();
  await expect(page).toHaveURL("/id/button/usage");
});

test("docs dashboard supports component discovery and keyboard editing on a phone", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 780 });
  await page.goto("/");
  await expect(page).toHaveURL("/id/overview");
  await expect(
    page.getByRole("heading", { level: 1, name: "Components", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText("Animated components for React and React Native apps."),
  ).toBeVisible();
  await expect(page.locator('article a[href="/id/particle-chart"]')).toBeVisible();
  await expect(page.locator('article a[href="/id/button"]')).toBeVisible();
  await page.locator('article:has(a[href="/id/inline-edit"])').scrollIntoViewIfNeeded();
  const open = page.getByRole("button", { name: /Edit Workspace name/ });
  await expect(open).toBeVisible();
  await audit(page);
  await open.press("Enter");
  const input = page.getByRole("textbox", { name: "Workspace name" });
  await expect(input).toBeFocused();
  await input.fill("admin");
  await input.press("Enter");
  await expect(page.getByRole("alert")).toContainText("unchanged");
  await input.fill("New studio");
  await input.press("Enter");
  await expect(open).toContainText("New studio");
  await expect(open).toBeFocused();
  await open.press("Enter");
  await input.fill("discard");
  await input.press("Escape");
  await expect(open).toContainText("New studio");
  await page.getByRole("button", { name: "Switch to dark mode" }).click();
  await page.addStyleTag({ content: "* {transition:none!important}" });
  await audit(page);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(360);
  await page.keyboard.press("Control+k");
  const search = page.getByRole("textbox", { name: "Find a page" });
  await search.fill("date range");
  await search.press("Enter");
  await expect(page).toHaveURL("/id/date-range-picker");
  await page.keyboard.press("Control+k");
  await search.fill("icons");
  await search.press("Enter");
  await expect(page).toHaveURL("/id/icons");
});

test("environment rows mask, validate and discard changes without affecting saved rows", async ({
  page,
}) => {
  await page.goto("/id/environment-editor");
  const panel = page.locator("#preview .canvas");
  await panel.getByText("Bulk paste").click();
  const paste = panel.getByLabel("Paste variables");
  await paste.fill("BROKEN");
  await panel.getByText("Add rows").click();
  await expect(panel.getByRole("alert")).toContainText("NAME=value");
  await paste.fill("# sample\nREGION=a=b");
  await panel.getByText("Add rows").click();
  await panel.getByText("Save changes").click();
  await expect(panel.getByLabel("Variable value 3")).toHaveCount(0);
  await expect(panel.getByLabel("Variable value 2")).toHaveValue("a=b");
  await panel.getByText("Add variable").click();
  const value = panel.getByLabel("Variable value 3");
  await value.fill("a=b");
  await panel.getByLabel("Variable name 3").fill("REGION");
  await panel.getByText("Save changes").click();
  await expect(panel.getByRole("alert")).toContainText("unique");
  await expect(value).toHaveAttribute("type", "password");
  await panel.getByText("Reveal").click();
  await expect(value).toHaveValue("a=b");
  await panel.getByLabel("Variable name 3").fill("EXTRA");
  await panel.getByText("Save changes").click();
  await expect(value).toHaveAttribute("type", "password");
  await panel.getByRole("button", { name: "Remove EXTRA" }).click();
  await panel.getByText("Discard").click();
  await expect(value).toHaveValue("a=b");
});

test("key actions require confirmation, copy only on request and allow recovery", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/id/api-key-manager");
  const panel = page.locator("#preview .canvas");
  await panel.getByLabel("Reveal key").click();
  await expect(panel.locator("code")).toHaveText("demo_47f31a6b");
  await panel.getByLabel("Copy key").click();
  await expect
    .poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toBe("demo_47f31a6b");
  await panel.getByText("Rotate key").click();
  await panel.getByText("Cancel").click();
  await panel.getByText("Rotate key").click();
  await panel.getByText("Confirm rotate").click();
  await panel.getByLabel("Reveal key").click();
  await expect(panel.locator("code")).not.toHaveText("demo_47f31a6b");
  await panel.getByText("Revoke", { exact: true }).click();
  await panel.getByText("Confirm revoke").click();
  await expect(panel.locator("code")).toHaveCount(0);
  await panel.getByText("Create key").click();
  await expect(panel.getByLabel("Reveal key")).toBeVisible();
});

test("double-clicking rotate asks for confirmation instead of replacing the key", async ({
  page,
}) => {
  await page.goto("/id/api-key-manager");
  const panel = page.locator("#preview .canvas");
  await panel.getByText("Rotate key").dblclick();
  await expect(panel.getByText("Confirm rotate")).toBeVisible();
  await expect(panel.getByText("Cancel")).toBeFocused();
  await panel.getByText("Cancel").press("Enter");
  await panel.getByLabel("Reveal key").click();
  await expect(panel.locator("code")).toHaveText("demo_47f31a6b");
  await panel.getByText("Rotate key").click();
  await panel.getByText("Confirm rotate").click();
  await expect(panel.getByText("Rotate key")).toBeFocused();
});

test("deployment stages expose logs and resume after a retry", async ({ page }) => {
  await page.goto("/id/deployment-timeline");
  const panel = page.locator("#preview .canvas");
  await panel.getByText("Redeploy").press("Enter");
  await panel.locator("summary").nth(1).press("Enter");
  const chevron = panel.locator("summary").nth(1).locator(".id-disclosure");
  await expect(chevron).toHaveCSS("rotate", "90deg");
  await expect(panel.getByText(/Build timed out/)).toBeVisible();
  await panel.getByText("Retry Build application").click();
  await expect(panel.getByRole("status")).toContainText("Deploy to edge Complete");
  await expect(panel.getByText("Compiled 21 routes")).toBeVisible();
  await panel.locator("summary").nth(1).press("Enter");
  await expect(chevron).toHaveCSS("rotate", "none");
});

test("multiple filters combine and removing a condition restores results", async ({ page }) => {
  await page.goto("/id/filter-builder");
  const panel = page.locator("#preview .canvas");
  await panel.getByText("Add filter").click();
  await panel.getByRole("button", { name: "Field 2, Status" }).press("ArrowDown");
  await page.getByRole("menuitem", { name: "Branch" }).click();
  const results = panel.locator("[aria-live]");
  await expect(results).toHaveText("Web");
  await panel.getByRole("button", { name: "Operator 2, is" }).press("Enter");
  await page.getByRole("menuitem", { name: "is not" }).click();
  await expect(results).toHaveText("API");
  await panel.getByLabel("Remove filter 2").click();
  await expect(results).toHaveText("Web · API");
});

test("custom dates validate and keep the preview in Idiom", async ({ page }) => {
  await page.clock.setFixedTime(new Date(2026, 3, 20));
  await page.goto("/id/date-range-picker");
  const preview = page.locator("#preview");
  const compare = preview.getByRole("checkbox", { name: "Compare to previous period" });
  await expect(compare).toHaveCSS("appearance", "none");
  await compare.press("Space");
  await expect(compare).not.toBeChecked();
  await preview.getByRole("button", { name: "Last 7 days" }).press("Enter");
  const dialog = page.getByRole("dialog");
  await dialog.getByRole("button", { name: "Calendar", exact: true }).click();
  const day = dialog.getByRole("button", { name: "April 16, 2026" });
  await day.click();
  await expect(dialog.getByText("Apply dates")).toBeDisabled();
  await day.press("ArrowLeft");
  await page.keyboard.press("ArrowLeft");
  await expect(dialog.getByRole("button", { name: "April 14, 2026" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(dialog.getByRole("button", { name: "April 15, 2026" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await dialog.getByText("Apply dates").press("Enter");
  await expect(preview).toContainText("2026-04-14");
  await expect(preview.getByRole("button", { name: "Compare", exact: true })).toHaveCount(0);
  await expect(page).toHaveURL("/id/date-range-picker");
});

test("original theme selection is separate from installation and searchable by original name", async ({
  page,
}) => {
  await page.goto("/id/inline-edit");
  const picker = page.getByRole("button", { name: /Browse themes/ });
  await picker.click();
  await page.getByRole("searchbox").fill("vercel");
  await page.getByRole("button", { name: "Monochrome" }).click();
  await expect(page).toHaveURL("/id/inline-edit");
  await expect(page.getByText(/npx shadcn add .*id\/inline-edit.json/)).toBeVisible();
  const toggle = page.getByRole("checkbox", { name: "Include Monochrome theme" });
  const css = page.locator(".snippet").filter({ hasText: "lib/custom.css" });
  await expect(css).toContainText("--primary:");
  await toggle.uncheck();
  await expect(css).toHaveCount(0);
  for (const name of ["Kiln", "Tide", "Blueprint"]) {
    await picker.click();
    await page.getByRole("button", { name, exact: true }).click();
    await page.reload();
    await expect(picker).toHaveAccessibleName(new RegExp(name));
    await expect(css).toContainText(".dark");
    await audit(page);
    await page.getByRole("button", { name: "Switch to dark mode" }).click();
    const edit = page.getByRole("button", { name: /Edit Workspace name/ }).locator(".id-action");
    expect(
      await edit.evaluate(
        (label) =>
          getComputedStyle(label).color ===
          getComputedStyle(label.parentElement as HTMLElement).color,
      ),
    ).toBe(true);
    await audit(page);
    await page.getByRole("button", { name: "Switch to light mode" }).click();
  }
});

test("old component directory links open the dashboard without adding history", async ({
  page,
}) => {
  await page.goto("/id/button");
  await page.goto("/#/components");
  await expect(page).toHaveURL("/id/overview");
  await expect(page.locator('a[href="/components"], a[href="#/components"]')).toHaveCount(0);
  await expect(page.getByRole("navigation", { name: "Documentation" })).toBeVisible();
  await page.goBack();
  await expect(page).toHaveURL("/id/button");
});

test("the color mode follows the system", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /Browse themes/ }).click();
  const mode = page.getByRole("combobox", { name: "Color mode" });
  await mode.press("Enter");
  await expect(page.getByRole("option", { name: "Dark" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(mode).toBeFocused();
  await mode.click();
  await page.getByRole("option", { name: "System", exact: true }).click();
  await page.keyboard.press("Escape");
  await page.emulateMedia({ colorScheme: "dark" });
  await expect(page.locator("html")).toHaveClass("dark");
  await page.reload();
  await expect(page.locator("html")).toHaveClass("dark");
  await page.emulateMedia({ colorScheme: "light" });
  await expect(page.locator("html")).not.toHaveClass("dark");
});

test("Dropdown is shared, keyboard operable and respects reduced motion", async ({
  page,
  request,
}) => {
  await page.setViewportSize({ width: 360, height: 750 });
  await page.goto("/id/dropdown");
  const trigger = page.locator("#preview .id-dropdown");
  await trigger.press("ArrowDown");
  const menu = page.getByRole("menu");
  await expect(menu).toBeVisible();
  await expect(menu).toHaveCSS("transition-property", "opacity, filter");
  await expect(menu).toHaveCSS("transform", "none");
  await expect(menu).toHaveCSS("opacity", "1");
  await audit(page);
  await menu.evaluate((element) => {
    element.addEventListener("transitionrun", (event) => {
      if (
        event.target === element &&
        event instanceof TransitionEvent &&
        event.propertyName === "opacity"
      ) {
        document.body.dataset.menuExit = getComputedStyle(element).transform;
      }
    });
  });
  await page.keyboard.press("End");
  await page.keyboard.press("Enter");
  await expect(page.locator("body")).toHaveAttribute("data-menu-exit", "none");
  await expect(menu).toHaveCount(0);
  await expect(trigger).toBeFocused();
  await expect(trigger).toHaveText("Markdown");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await trigger.press("Enter");
  await expect(menu).toHaveCSS("transition-duration", "0s");
  const selected = menu.getByRole("menuitem", { name: "Markdown" });
  await expect(selected).toHaveAttribute("aria-current", "true");
  await selected.hover();
  const check = selected.locator("svg");
  await expect(check).toBeVisible();
  expect(await check.evaluate((node) => node.getAnimations({ subtree: true }).length)).toBe(0);
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
  const standalone = await (await request.get("/r/id/dropdown.json")).json();
  for (const slug of [
    "filter-builder",
    "environment-editor",
    "member-access",
    "date-range-picker",
  ]) {
    const item = await (await request.get(`/r/id/${slug}.json`)).json();
    expect(item.files).toContainEqual(standalone.files[0]);
    expect(item.dependencies).toContain("@base-ui/react");
    await page.goto(`/id/${slug}`);
    await page.getByRole("button", { name: "Source", exact: true }).click();
    await page.getByRole("button", { name: "dropdown.tsx" }).click();
    await expect(page.locator("#preview")).toContainText("export const Dropdown");
  }
});

test("switching environments keeps each saved value and protects unsaved drafts", async ({
  page,
}) => {
  await page.goto("/id/environment-editor");
  const preview = page.locator("#preview");
  const switcher = preview.locator(".id-dropdown");
  await switcher.click();
  await page.getByRole("menuitem", { name: "Preview", exact: true }).click();
  await preview.getByLabel("Variable value 1").fill("updated.example");
  await expect(switcher).toBeDisabled();
  await preview.getByText("Save changes").click();
  await switcher.click();
  await page.getByRole("menuitem", { name: "Production" }).click();
  await expect(preview.getByLabel("Variable value 1")).toHaveValue("api.example.com");
  await switcher.click();
  await page.getByRole("menuitem", { name: "Preview" }).click();
  await expect(preview.getByLabel("Variable value 1")).toHaveValue("updated.example");
});

test("inline editing keeps its position and hands focus back during the fade", async ({ page }) => {
  await page.goto("/id/inline-edit");
  const panel = page.locator("#preview .id-panel");
  const edit = panel.getByRole("button", { name: /Edit Workspace/ });
  const before = await panel.boundingBox();
  await edit.press("Enter");
  const input = panel.getByRole("textbox");
  await expect(input).toBeFocused();
  await expect(panel.locator("[inert]")).toHaveCSS("opacity", "0");
  expect(await panel.boundingBox()).toEqual(before);
  await input.press("Escape");
  await expect(edit).toBeFocused();
  await expect(panel.locator("[inert]")).toHaveCSS("visibility", "hidden");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await edit.press("Enter");
  await expect(input).toBeFocused();
  await expect(panel.locator(".id-switch > div")).toHaveCSS("transition-duration", "0s");
});

test("hiding a key replaces the secret immediately, even during a reveal", async ({ page }) => {
  await page.goto("/id/api-key-manager");
  const panel = page.locator("#preview .canvas");
  await panel.getByLabel("Reveal key").press("Enter");
  const secret = panel.locator("code");
  await expect(secret).toHaveCSS("transition-property", "opacity, filter");
  await panel.getByLabel("Hide key").press("Enter");
  expect(await secret.textContent()).toBe("•••• •••• ••••");
  await panel.getByText("Rotate key").press("Enter");
  const note = panel.locator(".id-fold");
  await expect(note).toHaveCSS("opacity", "1");
  await panel.getByText("Cancel").press("Enter");
  await expect(note).toBeHidden();
});
