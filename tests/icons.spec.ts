import { expect, test } from "@playwright/test";
import registry from "../registry.json" with { type: "json" };
import { audit } from "./accessibility";

const icons = registry.items.filter((item) => item.name.startsWith("id-icon-"));

test("each icon animates on focus and installs independently", async ({ page, request }) => {
  test.setTimeout(90_000);
  await page.goto("/id/icons");
  const grid = page.locator(".icon-grid");
  await expect(grid.getByRole("link")).toHaveCount(icons.length);
  expect(icons.length).toBeGreaterThan(0);
  for (const item of icons) {
    const slug = item.name.slice("id-icon-".length);
    const tile = grid.locator(`a[href="/id/icons/${slug}"]`);
    // Inspect playback in the focus event's frame, even on a busy browser worker.
    const started = await tile.evaluate((node) => {
      node.focus();
      return node.querySelector("svg")?.getAnimations({ subtree: true }).length;
    });
    expect(started, slug).toBeGreaterThan(0);
    await tile.press("Enter");
    await expect(tile).toHaveAttribute("aria-current", "true");
    await expect(page.getByRole("heading", { name: `Install ${item.title}` })).toBeVisible();
    const response = await request.get(`/r/id/icons/${slug}.json`);
    const { files, dependencies } = await response.json();
    expect(dependencies).toEqual([]);
    expect(files.map(({ target }: { target: string }) => target)).toEqual([
      `@components/idiom/id/icons/${slug}.tsx`,
      "@components/idiom/id/internal/motion-icon.tsx",
    ]);
    expect(files[0].content).toContain(`export const ${item.title} =`);
  }
  await audit(page);
});

test("icons wait for interaction and respond across the entire control", async ({ page }) => {
  await page.goto("/id/icons/bell");
  const preview = page.locator(".icon-stage > svg");
  const playing = () => preview.evaluate((node) => node.getAnimations({ subtree: true }).length);
  await expect(preview).toBeVisible();
  expect(await playing()).toBe(0);

  const search = page.locator("button.search");
  await search.hover({ position: { x: 8, y: 8 } });
  expect(
    await search.locator("svg").evaluate((node) => node.getAnimations({ subtree: true }).length),
  ).toBeGreaterThan(0);

  const tile = page.locator('.icon-grid a[href="/id/icons/grid"]');
  await tile.hover({ position: { x: 8, y: 8 } });
  expect(
    await tile.locator("svg").evaluate((node) => node.getAnimations({ subtree: true }).length),
  ).toBeGreaterThan(0);
  expect(await playing()).toBe(0);
  await tile.click();
  await expect(page.getByRole("button", { name: "Replay Grid" })).toBeVisible();
  await expect.poll(playing).toBeGreaterThan(0);
  await page.goBack();
  await expect(page.getByRole("button", { name: "Replay Bell" })).toBeVisible();
  expect(await playing()).toBe(0);
  await preview.hover();
  expect(await playing()).toBeGreaterThan(0);
  await expect.poll(playing).toBe(0);
  await preview.click();
  expect(await playing()).toBeGreaterThan(0);
});

test("Menu previews navigation while hovered or focused and opens the drawer only on activation", async ({
  page,
}) => {
  await page.setViewportSize({ width: 800, height: 760 });
  await page.goto("/id/icons/menu");
  const menu = page.getByRole("button", { name: "Open navigation" });
  const drawer = page.getByRole("dialog", { name: "Navigation" });
  const rows = menu.locator("path");
  const pose = () =>
    rows.evaluateAll((paths) =>
      paths.map((path) => {
        const style = getComputedStyle(path);
        return style.transform === "none" && style.strokeDasharray !== "none";
      }),
    );
  const idle = [false, false, false];
  const list = [true, true, true];
  await expect(menu).toBeVisible();
  expect(await pose()).toEqual(idle);
  await menu.hover({ position: { x: 3, y: 3 } });
  await expect.poll(pose).toEqual(list);
  await expect(drawer).toBeHidden();
  await page.mouse.move(500, 160);
  await expect.poll(pose).toEqual(idle);
  await page.keyboard.press("Tab");
  await menu.focus();
  await expect.poll(pose).toEqual(list);
  await menu.press("Enter");
  await expect(drawer).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  await page.keyboard.press("Tab");
  await expect.poll(pose).toEqual(idle);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await menu.hover();
  expect(await menu.evaluate((node) => node.getAnimations({ subtree: true }).length)).toBe(0);
  await menu.click();
  await expect(drawer).toBeVisible();
});

test("temporary strokes appear during playback and clear on replay or cancellation", async ({
  page,
}) => {
  await page.goto("/id/icons/heart");
  const preview = page.locator(".icon-stage > svg");
  const beat = preview.locator('[data-part="beat"]');
  await expect(preview).toHaveAttribute("stroke-width", "1.5");
  await expect(beat).toHaveCSS("opacity", "0");
  for (const trigger of ["hover", "click"]) {
    if (trigger === "hover") await preview.hover();
    else await preview.click();
    const count = await beat.evaluate((node) => {
      const active = node.getAnimations();
      for (const animation of active) {
        animation.pause();
        animation.currentTime = Number(animation.effect?.getTiming().duration) / 2;
      }
      return active.length;
    });
    expect(count).toBe(1);
    expect(await beat.evaluate((node) => Number(getComputedStyle(node).opacity))).toBeGreaterThan(
      0,
    );
  }
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(beat).toHaveCSS("opacity", "0");
  await expect(preview).toBeVisible();
});

test("a customized icon example matches the preview and manual install", async ({
  page,
  context,
  baseURL,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  await page
    .getByRole("navigation", { name: "Documentation" })
    .getByRole("link", { name: "Icons", exact: true })
    .click();
  const search = page.getByRole("searchbox");
  await search.fill("notification");
  await page.locator(".icon-grid a").click();
  await expect(page).toHaveURL("/id/icons/bell");
  await page.getByRole("slider", { name: /Size/ }).press("End");
  await page.getByRole("slider", { name: /Stroke/ }).press("Home");
  await page.getByLabel("Icon color").fill("#08743c");
  const icon = page.locator(".icon-stage > svg");
  await expect(icon).toHaveAttribute("stroke-width", "1");
  await expect(icon).toHaveAttribute("width", "64");
  await expect(icon).toHaveCSS("color", "rgb(8, 116, 60)");
  await page.getByRole("button", { name: "Copy example" }).click();
  const usage = await page.evaluate(() => navigator.clipboard.readText());
  expect(usage).toContain('<BellIcon size={64} strokeWidth={1} color="#08743c" />');
  await page.getByRole("button", { name: "Copy install command" }).click();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    `npx shadcn add ${baseURL}/r/id/icons/bell.json`,
  );
  await page.getByRole("button", { name: "Source", exact: true }).click();
  await expect(page.locator(".source-path")).toHaveText("components/idiom/id/icons/bell.tsx");
  await page.getByRole("button", { name: "internal/motion-icon.tsx", exact: true }).click();
  await expect(page.locator(".source-path")).toHaveText(
    "components/idiom/id/internal/motion-icon.tsx",
  );
  await page.goBack();
  await expect(page.getByRole("heading", { name: "Install SendIcon" })).toBeVisible();
  await page.goForward();
  await expect(page.locator(".source-path")).toHaveText("components/idiom/id/icons/bell.tsx");
});

test("reduced motion cancels playback and keeps touch and keyboard controls usable", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto("/id/icons/compass");
  const stage = page.getByRole("button", { name: "Replay Compass" });
  await stage.click();
  const playing = () => stage.evaluate((node) => node.getAnimations({ subtree: true }).length);
  expect(await playing()).toBeGreaterThan(0);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect.poll(playing).toBe(0);
  await stage.press("Enter");
  expect(await playing()).toBe(0);
  await page.getByRole("button", { name: "Switch to dark mode" }).click();
  await page.getByRole("searchbox").fill("missing");
  await page.getByRole("button", { name: "Clear search" }).click();
  await expect(page.locator(".icon-grid a")).toHaveCount(icons.length);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  await audit(page);
});

test("icon keywords open a shareable, reloadable icon page", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Control+k");
  const search = page.getByRole("textbox", { name: "Find a page" });
  await search.fill("notification icon");
  await search.press("Enter");
  await expect(page).toHaveURL("/id/icons/bell");
  await page
    .getByRole("navigation", { name: "On this page" })
    .getByRole("link", { name: "Installation" })
    .click();
  await expect(page).toHaveURL("/id/icons/bell/installation");
  await page.reload();
  await expect(page.getByRole("heading", { name: "Install BellIcon" })).toBeInViewport();
});

test("touch selection previews the icon even at the bottom of the gallery", async ({
  browser,
  baseURL,
}) => {
  const page = await browser.newPage({
    viewport: { width: 360, height: 740 },
    hasTouch: true,
    baseURL,
  });
  await page.goto("/id/icons");
  const last = page.locator(".icon-grid a").last();
  await last.tap();
  const stage = page.getByRole("button", { name: `Replay ${await last.innerText()}` });
  await expect(stage).toBeInViewport({ ratio: 1 });
  await stage.tap();
  expect(
    await stage.evaluate((node) => node.getAnimations({ subtree: true }).length),
  ).toBeGreaterThan(0);
  await page.close();
});

test("the example is selected for manual copying when the clipboard is blocked", async ({
  page,
}) => {
  await page.addInitScript(() =>
    Object.defineProperty(navigator, "clipboard", { value: undefined }),
  );
  await page.goto("/id/icons/eye");
  await page.getByRole("button", { name: "Copy example" }).click();
  await expect
    .poll(() => page.evaluate(() => window.getSelection()?.toString()))
    .toContain("<EyeIcon");
});
test("duotone applies throughout the gallery, follows moving parts and copies the selected colors", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/id/icons/bell");
  const grid = page.locator(".icon-grid");
  const preview = page.locator(".icon-stage > svg");
  const fill = preview.locator('[data-tone="secondary"]');
  await page.getByRole("button", { name: "Duotone", exact: true }).click();
  await expect(grid.locator('[data-tone="secondary"]')).toHaveCount(icons.length);
  await expect(fill).toHaveCSS("opacity", "0.2");
  await page.getByLabel("Icon color").fill("#123456");
  await expect(fill).toHaveCSS("fill", "rgb(18, 52, 86)");
  await page.getByLabel("Fill color").fill("#8c45dc");
  await page.getByLabel("Fill opacity").fill("45");
  await expect(fill).toHaveCSS("fill", "rgb(140, 69, 220)");
  await expect(fill).toHaveCSS("opacity", "0.45");
  await preview.hover();
  const transforms = await preview.evaluate((node) => {
    for (const animation of node.getAnimations({ subtree: true })) {
      animation.pause();
      animation.currentTime = 150;
    }
    return [...node.querySelectorAll('[data-follow="dome"],[data-part="dome"]')].map(
      (part) => getComputedStyle(part).transform,
    );
  });
  expect(transforms).toHaveLength(2);
  expect(transforms[0]).not.toBe("none");
  expect(transforms[0]).toBe(transforms[1]);
  await grid.getByRole("link", { name: "Heart", exact: true }).click();
  await expect(fill).toHaveCSS("fill", "rgb(140, 69, 220)");
  await page.getByRole("button", { name: "Copy example" }).click();
  const usage = await page.evaluate(() => navigator.clipboard.readText());
  expect(usage).toContain("<HeartIcon");
  expect(usage).toContain('variant="duotone"');
  expect(usage).toContain('secondaryColor="#8c45dc"');
  expect(usage).toContain("secondaryOpacity={0.45}");
  await page.getByRole("button", { name: "Reset fill" }).click();
  await expect(fill).toHaveCSS("fill", "rgb(18, 52, 86)");
  await page.getByRole("button", { name: "Outline", exact: true }).click();
  await expect(fill).toHaveCount(0);
  await expect(grid.locator('[data-tone="secondary"]')).toHaveCount(0);
});

test("hover previews navigation without switching on a setting", async ({ page }) => {
  await page.goto("/id/icons/folder");
  const stage = page.locator(".icon-stage > svg");
  await stage.hover();
  const file = stage.locator('[data-part="file"]');
  await expect(file).toHaveCSS("opacity", "1");
  await page.mouse.move(0, 0);
  await expect(file).toHaveCSS("opacity", "0");
  await page.goto("/id/icons/switch");
  await stage.hover();
  const thumb = stage.locator('[data-part="thumb"]');
  await expect(thumb).not.toHaveCSS("transform", "none");
  const bounds = await stage.boundingBox();
  const knob = await thumb.boundingBox();
  if (!bounds || !knob) throw new Error("Missing switch geometry");
  expect(knob.x).toBeGreaterThan(bounds.x + bounds.width / 2);
});
