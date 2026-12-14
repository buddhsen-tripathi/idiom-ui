import { expect, test } from "@playwright/test";
import { audit } from "./accessibility";

test("the default collection ignores host variables until explicitly themed", async ({ page }) => {
  await page.goto("/cf/button");
  await page.addStyleTag({ content: ":root {--primary: red; --radius: 22px; --card: yellow; }" });
  const button = page.getByRole("button", { name: "Save changes" });
  await expect(button).toHaveCSS("background-color", "rgb(7, 92, 207)");
  await expect(button).toHaveCSS("border-radius", "9px");
  await page.goto("/vc/button");
  const deploy = page.getByRole("button", { name: "Deploy", exact: true });
  await expect(deploy).toHaveCSS("background-color", "rgb(23, 23, 23)");
  await expect(deploy).toHaveCSS("border-radius", "6px");
});

test("custom CSS follows navigation, mode and portals and can be removed", async ({ page }) => {
  await page.goto("/cf/button");
  await page.getByRole("button", { name: /Browse themes/ }).press("Enter");
  await page.getByRole("link", { name: "Theme settings" }).press("Enter");
  await expect(page).toHaveURL(/\/cf\/theming\/custom-theme$/);
  await page.getByText("Import CSS or JSON").click();
  const editor = page.getByLabel("Theme CSS or JSON");
  await editor.fill(`@layer base {
    :root {
      --primary:#123456;
      --primary-foreground: white;
      --radius: 11px;
      --card:#fafafa;
      --card-foreground:#272727;
      --popover:#fff;
    }
    .dark { --primary:#c4b5fd; --primary-foreground:#18181b; --popover:#352653; --popover-foreground:white; }
  }
  @theme inline { --color-primary: var(--primary); }`);
  await page.getByRole("button", { name: "Apply theme" }).press("Enter");
  await expect(page.getByRole("button", { name: "Save changes" })).toHaveCSS(
    "background-color",
    "rgb(18, 52, 86)",
  );
  await expect(page.locator(".theme-demo > div")).toHaveCSS("color", "rgb(39, 39, 39)");
  await page.goto("/cf/button");
  await expect(page.getByRole("button", { name: "Save changes" })).toHaveCSS(
    "border-radius",
    "11px",
  );
  await page.getByRole("button", { name: /switch collection/i }).click();
  await page.getByRole("link", { name: "Vercel", exact: true }).click();
  const button = page.getByRole("button", { name: "Deploy", exact: true });
  await expect(button).toHaveCSS("background-color", "rgb(18, 52, 86)");
  await page.getByRole("button", { name: "Switch to dark mode" }).click();
  await page.reload();
  await expect(button).toHaveCSS("background-color", "rgb(196, 181, 253)");
  await expect(button).toHaveCSS("color", "rgb(24, 24, 27)");
  for (const site of ["cf", "vc"]) {
    await page.goto(`/${site}/dialog`);
    await page.getByRole("button", { name: "Open dialog" }).click();
    await expect(page.getByRole("dialog")).toHaveCSS("background-color", "rgb(53, 38, 83)");
    await page.keyboard.press("Escape");
  }
  await page.goto("/vc/theming");
  await page.getByText("Import CSS or JSON").click();
  await page.getByRole("button", { name: "Reset to default" }).click();
  await page.reload();
  await expect(editor).toHaveValue("");
  await expect(page.getByRole("button", { name: "Save changes" })).toHaveCSS(
    "border-radius",
    "6px",
  );
  await expect(page.getByRole("button", { name: "Save changes" })).toHaveCSS(
    "background-color",
    "rgb(237, 237, 237)",
  );
});

test("theme JSON exports only supported variables, never pasted rules or URLs", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/cf/theming");
  await page.getByText("Import CSS or JSON").click();
  const editor = page.getByLabel("Theme CSS or JSON");
  const apply = page.getByRole("button", { name: "Apply theme" });
  const demo = page.getByRole("button", { name: "Save changes" });
  await editor.fill(
    JSON.stringify({
      type: "registry:style",
      cssVars: {
        theme: { radius: "0.75rem" },
        light: { primary: "oklch(0.5 0.1 240)", "font-sans": "Georgia, serif", unknown: "ignored" },
        dark: { primary: "#ddeeff" },
      },
      css: { body: { display: "none" } },
    }),
  );
  await apply.click();
  await expect(demo).toHaveCSS("border-radius", "12px");
  await expect(demo).toHaveCSS("font-family", /Georgia/);
  await expect(demo).toHaveCSS("background-color", /oklch\(0.5 0.1 240/);
  await page
    .locator("#use-your-theme + p + .snippet")
    .getByRole("button", { name: "Copy code" })
    .click();
  const text = await page.evaluate(() => navigator.clipboard.readText());
  expect(text).toContain('@import "../components/idiom/lib/custom.css";');
  expect(text).toContain("--primary: #ddeeff;");
  expect(text).not.toMatch(/unknown|body|ignored/);
  for (const bad of [
    "{oops",
    ":root { --primary: url(https://invalid.example/image); }",
    "body {display:none}",
    ":root { --primary: var(--missing); }",
  ]) {
    await editor.fill(bad);
    await apply.click();
    await expect(page.getByRole("alert")).toBeVisible();
    await expect(demo).toHaveCSS("border-radius", "12px");
  }
  await editor.fill(":root { --radius: 0px; --ink: red; } body { display: none }");
  await apply.click();
  await expect(demo).toHaveCSS("border-radius", "0px");
  await expect(demo).toHaveCSS("background-color", "rgb(7, 92, 207)");
  await expect(page.getByRole("heading", { level: 1 })).not.toHaveCSS("color", "rgb(255, 0, 0)");
});

test("example theme and its install snippet fit a phone and pass axe in both modes", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 820 });
  await page.goto("/vc/theming");
  await page.getByText("Import CSS or JSON").click();
  await page.getByRole("button", { name: "Load example" }).click();
  await page.getByRole("button", { name: "Apply theme" }).click();
  await expect(page.getByRole("button", { name: "Save changes" })).toHaveCSS(
    "background-color",
    "rgb(109, 40, 217)",
  );
  await audit(page);
  await page.getByRole("button", { name: "Switch to dark mode" }).click();
  await expect(page.getByRole("button", { name: "Save changes" })).toHaveCSS(
    "background-color",
    "rgb(196, 181, 253)",
  );
  await audit(page);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(360);
});

test("browse, preview, dismiss and apply a bundled theme without leaving the component", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.route("https://tweakcn.com/**", (route) => route.abort());
  await page.goto("/cf/input");
  const domain = page.getByRole("textbox", { name: "Domain name" });
  await domain.fill("preserve.example");
  const open = page.getByRole("button", { name: /Browse themes/ });
  const panel = page.getByRole("dialog", { name: "Component themes" });
  const violet = panel.getByRole("button", { name: "Violet Bloom" });
  await open.click();
  await expect(panel.locator(".theme-tile")).toHaveCount(45);
  await audit(page);
  await violet.hover();
  await expect(domain).toHaveCSS("background-color", /oklch/);
  await page.keyboard.press("Escape");
  await expect(panel).toBeHidden();
  await expect(domain).toHaveCSS("background-color", "rgb(255, 255, 255)");
  await expect(open).toBeFocused();
  await open.click();
  await violet.click();
  await expect(panel).toBeHidden();
  await expect(open).toHaveAccessibleName(/Violet Bloom/);
  await expect(page).toHaveURL(/\/cf\/input$/);
  await expect(domain).toHaveValue("preserve.example");
  await expect(domain).toHaveCSS("background-color", /oklch/);
  await page.reload();
  await expect(open).toHaveAccessibleName(/Violet Bloom/);
  await page.goto("/vc/button");
  const deploy = page.getByRole("button", { name: "Deploy", exact: true });
  await expect(deploy).toHaveCSS("background-color", /oklch\(0.5393/);
  await page.getByRole("button", { name: "Switch to dark mode" }).click();
  await expect(deploy).toHaveCSS("background-color", /oklch\(0.6132/);
  await open.click();
  await expect(violet).toHaveAttribute("aria-pressed", "true");
  await panel.getByRole("button", { name: "Copy CSS" }).click();
  const css = await page.evaluate(() => navigator.clipboard.readText());
  expect(css).toContain("lib/custom.css");
  expect(css).toContain("--primary: oklch(0.5393");
  expect(css).toContain("--primary: oklch(0.6132");
  await panel.getByRole("button", { name: "Default" }).click();
  await expect(deploy).toHaveCSS("background-color", "rgb(237, 237, 237)");
});

test("keyboard users can search, preview with arrows and select with Enter", async ({ page }) => {
  await page.goto("/cf/button");
  const open = page.getByRole("button", { name: /Browse themes/ });
  await open.press("Enter");
  const search = page.getByRole("searchbox", { name: "Search themes" });
  await expect(search).toBeFocused();
  await search.fill("no result");
  await expect(page.getByText("No matching themes.")).toBeVisible();
  await search.fill("");
  await search.press("ArrowDown");
  await expect(page.getByRole("button", { name: "Kiln", exact: true })).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("button", { name: "Violet Bloom" })).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("button", { name: "Nature", exact: true })).toBeFocused();
  const action = page.getByRole("button", { name: "Save changes" });
  await expect(action).toHaveCSS("background-color", /oklch\(0.5234/);
  await page.keyboard.press("Enter");
  await expect(open).toHaveAccessibleName(/Nature selected/);
  await expect(action).toHaveCSS("background-color", /oklch\(0.5234/);
  await open.click();
  await search.fill("amETHyst");
  await search.press("Enter");
  await expect(open).toHaveAccessibleName(/Amethyst Haze/);
  await expect(action).toHaveCSS("background-color", /oklch\(0.6104/);
});

test("theming page offers the same one-click presets before import", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 780 });
  await page.goto("/vc/theming");
  await expect(page.getByLabel("Theme CSS or JSON")).toBeHidden();
  await page.getByRole("button", { name: "Show all 45 themes" }).click();
  await expect(page.locator(".theme-tile")).toHaveCount(45);
  const search = page.getByRole("searchbox", { name: "Search themes" });
  await search.fill("nature");
  await page.getByRole("button", { name: "Nature", exact: true }).click();
  await expect(page.getByRole("button", { name: "Save changes" })).toHaveCSS(
    "background-color",
    /oklch\(0.5234/,
  );
  await expect(page.locator("#use-your-theme + p + .snippet")).toContainText(
    "--primary: oklch(0.5234",
  );
  await page.getByRole("button", { name: /Browse themes/ }).click();
  const panel = page.getByRole("dialog", { name: "Component themes" });
  await expect(panel).toBeInViewport({ ratio: 1 });
  await panel.getByRole("button", { name: "Default" }).click();
  await expect(panel).toBeHidden();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(360);
});

test("an imported palette remains selectable after trying a preset and reloading", async ({
  page,
}) => {
  await page.goto("/cf/theming");
  await page.getByText("Import CSS or JSON").click();
  await page.getByLabel("Theme CSS or JSON").fill(":root {--primary: #452661;}");
  await page.getByRole("button", { name: "Apply theme" }).click();
  await page.goto("/cf/button");
  const open = page.getByRole("button", { name: /Browse themes/ });
  await open.click();
  await page.getByRole("button", { name: "Nature", exact: true }).click();
  await page.reload();
  await expect(open).toHaveAccessibleName(/Nature selected/);
  await open.click();
  await page.getByRole("button", { name: "Custom", exact: true }).click();
  await expect(page.getByRole("button", { name: "Save changes" })).toHaveCSS(
    "background-color",
    "rgb(69, 38, 97)",
  );
});

test("contrast hints follow the mode without changing preset colors", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.goto("/cf/button");
  const open = page.getByRole("button", { name: /Browse themes/ });
  await open.click();
  const panel = page.getByRole("dialog", { name: "Component themes" });
  const violet = panel.getByRole("button", { name: "Violet Bloom", exact: true });
  await expect(violet).not.toHaveAttribute("aria-description");
  await panel.getByRole("combobox", { name: "Color mode" }).click();
  await page.getByRole("option", { name: "Dark", exact: true }).click();
  await expect(violet).toHaveAccessibleDescription(/Low primary button text contrast/);
  await expect(violet).toContainText(/4\.1\d:1/);
  await expect(panel).toBeInViewport({ ratio: 1 });
  await violet.click();
  await expect(page.getByRole("button", { name: "Save changes" })).toHaveCSS(
    "background-color",
    /oklch\(0.6132/,
  );
});
