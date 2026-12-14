import { expect, test } from "@playwright/test";
import { audit } from "./accessibility";

test("one form keeps its state, palette and texture across all three designs", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/cf/playground");
  const preview = page.locator(".studio-stage");
  const name = preview.getByLabel("Project name");
  await name.fill("Studio");
  await preview.getByRole("switch").press("Space");
  await preview.getByRole("button", { name: /Environment/ }).press("ArrowDown");
  await page.getByRole("menuitem", { name: "Preview", exact: true }).click();
  await page.getByRole("button", { name: "Choose palette" }).click();
  await page.getByRole("button", { name: "Tide", exact: true }).click();
  await page.getByRole("combobox", { name: "Texture" }).click();
  await page.getByRole("option", { name: "Linen", exact: true }).click();
  await expect(page.getByLabel("Primary", { exact: true })).toHaveValue("#00675f");
  const save = preview.getByRole("button", { name: "Save changes" });
  const design = page.getByRole("navigation", { name: "Preview design" });
  for (const [title, slug, height] of [
    ["Cloudflare", "cf", "40px"],
    ["Idiom", "id", "34px"],
    ["Vercel", "vc", "36px"],
  ] as const) {
    await design.getByRole("link", { name: title }).press("Enter");
    await expect(page).toHaveURL(`/${slug}/playground`);
    await expect(name).toHaveValue("Studio");
    await expect(preview.getByRole("switch")).not.toBeChecked();
    await expect(preview.getByRole("button", { name: /Environment/ })).toContainText("Preview");
    await expect(save).toHaveCSS("height", height);
    await expect(save).toHaveCSS("background-color", "rgb(0, 103, 95)");
    await expect(preview.locator(":scope > div")).toHaveCSS(
      "background-image",
      /repeating-linear-gradient/,
    );
  }
  await page.getByLabel("Use only colors").uncheck();
  await expect(save).toHaveCSS("border-radius", "12px");
  await page.getByRole("combobox", { name: "Corners" }).click();
  await page.getByRole("option", { name: "4px", exact: true }).click();
  await expect(save).toHaveCSS("border-radius", "4px");
  await page.getByRole("button", { name: "Copy ui.tsx" }).click();
  const config = await page.evaluate(() => navigator.clipboard.readText());
  expect(config).toContain('from "./vc/index"');
  expect(config).toContain('"primary": "#00675f"');
  expect(config).toContain('"texture": "linen"');
  expect(config).toContain('"radius": "4px"');
  const download = page.waitForEvent("download");
  await page.getByRole("button", { name: "Download ui.tsx" }).click();
  const file = await download;
  expect(file.suggestedFilename()).toBe("ui.tsx");
  const { readFile } = await import("node:fs/promises");
  expect(await readFile(await file.path(), "utf8")).toEqual(config);
});

test("playground edits are scoped to each mode and portals inherit imported values", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 780 });
  await page.goto("/id/playground");
  const upload = page.getByLabel("Import CSS or JSON");
  const css = (source: string) =>
    upload.setInputFiles({ name: "app.css", mimeType: "text/css", buffer: Buffer.from(source) });
  await css(":root {--primary:url(https://example.com/);}");
  await expect(page.getByRole("alert")).toHaveText(/Invalid/);
  await css(
    ":root {--primary:#2643af;--primary-foreground:white;--popover:#f1f5ff;} .dark {--primary:#ffeeaa;--popover:#302e26;} body {display:none}",
  );
  const preview = page.locator(".studio-stage");
  const save = preview.getByRole("button", { name: "Save changes" });
  await expect(save).toHaveCSS("background-color", "rgb(38, 67, 175)");
  expect(await page.locator("html").evaluate((el) => el.style.getPropertyValue("--primary"))).toBe(
    "",
  );
  await page.getByLabel("Primary", { exact: true }).fill("#654321");
  await expect(save).toHaveCSS("background-color", "rgb(101, 67, 33)");
  await page.getByRole("button", { name: "Switch to dark mode" }).click();
  await expect(save).toHaveCSS("background-color", "rgb(255, 238, 170)");
  await preview.getByRole("button", { name: /Environment/ }).press("ArrowDown");
  await expect(page.getByRole("menu")).toHaveCSS("background-color", "rgb(48, 46, 38)");
  await page.keyboard.press("Escape");
  await preview.getByRole("button", { name: "Review" }).press("Enter");
  await expect(page.getByRole("dialog", { name: "Review settings" })).toHaveCSS(
    "background-color",
    "rgb(48, 46, 38)",
  );
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: "Switch to light mode" }).click();
  await expect(save).toHaveCSS("background-color", "rgb(101, 67, 33)");
  await page.getByRole("button", { name: "Reset edits" }).click();
  await expect(save).toHaveCSS("background-color", "rgb(38, 67, 175)");
});

test("shared controls remain accessible on narrow screens", async ({ page, request }) => {
  const kit = await (await request.get("/r/kit.json")).json();
  const paths = kit.files.map((f: { target: string }) => f.target);
  expect(new Set(paths).size).toBe(paths.length);
  expect(paths).toContain("@components/idiom/project-settings.tsx");
  for (const slug of ["vc", "cf", "id"]) {
    expect(paths).toContain(`@components/idiom/${slug}/index.ts`);
    await page.setViewportSize({ width: 320, height: 800 });
    await page.goto(`/${slug}/playground`);
    await page.getByRole("tab", { name: "Access" }).press("Enter");
    await page.getByRole("radio", { name: "Public" }).press("Space");
    await expect(page.getByRole("radio", { name: "Public" })).toBeChecked();
    await page.getByRole("textbox", { name: "Release notes" }).fill("Test");
    await page.addStyleTag({ content: "*{transition:none!important}" });
    await audit(page);
    await page.getByRole("button", { name: /Switch to (light|dark) mode/ }).click();
    await page.getByRole("tab", { name: "General" }).press("Enter");
    await audit(page);
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  }
});

for (const width of [1600, 360]) {
  test(`playground controls stay in place across designs at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 960 });
    await page.goto("/id/playground");
    const designs = page.getByRole("navigation", { name: "Preview design" });
    const toolbar = page.locator(".studio-tools");
    await expect(toolbar).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    const bounds = await toolbar.boundingBox();
    const positions = await toolbar.evaluateHandle((node) => {
      const tops = new Set<number>();
      new ResizeObserver(() => tops.add(node.getBoundingClientRect().top)).observe(
        node.parentElement ?? node,
      );
      return tops;
    });
    for (const title of ["Cloudflare", "Vercel", "Idiom"]) {
      const link = designs.getByRole("link", { name: title });
      await link.click();
      await expect(link).toHaveAttribute("aria-current", "page");
      expect(await toolbar.boundingBox()).toEqual(bounds);
      await page.getByRole("tab", { name: "Access" }).click();
      await expect(page.getByLabel("Release notes")).toBeVisible();
      expect(await toolbar.boundingBox()).toEqual(bounds);
      await page.getByRole("tab", { name: "General" }).click();
    }
    expect(await positions.evaluate((tops) => [...tops])).toEqual([bounds?.y]);
  });
}

test("playground options share the docs styling and support keyboard editing", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 720 });
  await page.goto("/id/playground");
  const tools = page.locator(".studio-tools");
  const toggle = tools.getByRole("checkbox", { name: /Use only colors/ });
  const swatch = tools.getByLabel("Primary", { exact: true });
  await expect(toggle).toHaveCSS("appearance", "none");
  await expect(tools.locator("select")).toHaveCount(0);
  await expect(swatch).toHaveCSS("height", "34px");
  for (const mode of ["light", "dark"]) {
    if (mode === "dark") await page.getByRole("button", { name: "Switch to dark mode" }).click();
    for (const name of ["Texture", "Corners", "Font", "Shadow"]) {
      const field = tools.getByRole("combobox", { name, exact: true });
      await expect(field).toHaveCSS("height", "34px");
      await field.press("Enter");
      const list = page.getByRole("listbox", { name });
      await expect(list).toBeInViewport({ ratio: 1 });
      await expect(list.getByRole("option", { selected: true })).toHaveCount(1);
      if (name === "Shadow") {
        await expect(tools.locator(".docs-popup[data-open]")).toHaveCSS("opacity", "1");
        await audit(page);
      }
      await page.keyboard.press("Escape");
      await expect(field).toBeFocused();
      await expect(list).toBeHidden();
    }
  }
  const shadow = tools.getByRole("combobox", { name: "Shadow" });
  await shadow.press("Enter");
  await expect(page.getByRole("option", { name: "Original" })).toBeFocused();
  await page.keyboard.press("End");
  await expect(page.getByRole("option", { name: "Deep" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(shadow).toHaveText("Deep");
  await expect(shadow).toBeFocused();
  await toggle.press("Space");
  await expect(toggle).not.toBeChecked();
  await tools.getByRole("button", { name: "Reset edits" }).click();
  await expect(toggle).toBeChecked();
  await expect(shadow).toHaveText("Original");
});
