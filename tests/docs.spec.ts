import { expect, test } from "@playwright/test";
import collections from "../collections.json" with { type: "json" };
import registry from "../registry.json" with { type: "json" };
import { audit } from "./accessibility";

test.describe.configure({ mode: "parallel" });

test("GitHub navigation opens a new tab and keeps the docs open", async ({ page, context }) => {
  const repo = "https://github.com/buddhsen-tripathi/idiom-ui";
  await context.route("https://github.com/**", (route) => route.fulfill({ body: "GitHub" }));
  await context.route("https://api.github.com/repos/buddhsen-tripathi/idiom-ui", (route) =>
    route.fulfill({ json: { stargazers_count: 1234 } }),
  );
  await page.goto("/id/overview");
  await expect(page.getByRole("link", { name: "GitHub 1.2K stars" })).toBeVisible();
  await expect(page.locator(".github")).toHaveAttribute("title", "GitHub, 1234 stars");
  const tab = page.waitForEvent("popup");
  await page.getByRole("link", { name: "GitHub" }).press("Enter");
  const github = await tab;
  await expect(github).toHaveURL(repo);
  expect(await github.evaluate(() => window.opener)).toBeNull();
  await github.close();
  await expect(page).toHaveURL("/id/overview");

  await page.getByRole("button", { name: /Switch collection/ }).click();
  const request = page.getByRole("link", { name: "Request a collection" });
  await expect(request).toHaveAttribute("href", `${repo}/issues/new?template=collection.md`);
  await expect(request).toHaveAttribute("target", "_blank");
});

test("the repository link survives unavailable star data on small phones", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.route("https://api.github.com/repos/**", (route) => route.fulfill({ status: 403 }));
  await page.goto("/vc/playground");
  const link = page.getByRole("link", { name: /GitHub/ });
  await expect(link).toBeInViewport({ ratio: 1 });
  await expect(link).toHaveAttribute("href", "https://github.com/buddhsen-tripathi/idiom-ui");
  await expect(page.getByRole("button", { name: "Switch to dark mode" })).toBeInViewport({
    ratio: 1,
  });
});

test("maker credit clears the outline and stays below the content on phones", async ({
  page,
  context,
}) => {
  const url = "https://www.buddhsentripathi.com/";
  await context.route(url, (route) => route.fulfill({ body: "Portfolio" }));
  await page.setViewportSize({ width: 1131, height: 420 });
  await page.goto("/cf/theming");
  const credit = page.getByRole("link", { name: "Made by Buddhsen Tripathi" });
  await expect(credit.locator("img")).toHaveAttribute(
    "src",
    "https://cdn.buddhsentripathi.com/assets/profpic2.jpg",
  );
  await expect(credit).toHaveCSS("position", "fixed");
  await expect(credit).toBeInViewport({ ratio: 1 });
  const outline = await page.getByRole("navigation", { name: "On this page" }).boundingBox();
  const card = await credit.boundingBox();
  if (!outline || !card) throw new Error("Missing outline or credit");
  expect(outline.y + outline.height).toBeLessThan(card.y);
  const opened = page.waitForEvent("popup");
  await credit.press("Enter");
  const portfolio = await opened;
  await expect(portfolio).toHaveURL(url);
  await portfolio.close();
  await expect(page).toHaveURL("/cf/theming");
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto("/id/playground");
  await page.getByRole("button", { name: "Switch to dark mode" }).click();
  await expect(credit.locator("img")).toHaveAttribute(
    "src",
    "https://cdn.buddhsentripathi.com/assets/profpic.jpg",
  );
  await expect(credit).toHaveCSS("position", "static");
  await credit.scrollIntoViewIfNeeded();
  await expect(credit).toBeInViewport({ ratio: 1 });
});

for (const site of Object.keys(collections)) {
  const items = registry.items.filter((item) => item.name.startsWith(`${site}-`));
  for (const theme of ["light", "dark"]) {
    test(`all ${site} ${theme} previews are accessible and link to installable source`, async ({
      page,
      baseURL,
    }) => {
      test.setTimeout(120_000);
      await page.goto(`/${site}/overview`);
      await page.addStyleTag({ content: "* { transition: none !important; }" });
      if (theme === "dark") await page.getByRole("button", { name: "Switch to dark mode" }).click();
      await expect(page.getByRole("article")).toHaveCount(items.length);
      await audit(page);
      for (const item of items) {
        const slug = item.name.slice(site.length + 1);
        const navigation = page.getByRole("navigation", { name: "Documentation" });
        const collapsed = navigation.locator("details:not([open])").filter({
          has: page.locator(`a[href="/${site}/${slug}"]`),
        });
        if (await collapsed.count()) await collapsed.locator("summary").click();
        await navigation.getByRole("link", { name: item.title, exact: true }).click();
        await expect(page.getByRole("heading", { level: 1 })).toHaveText(item.title);
        await expect(
          page.getByText(`npx shadcn add ${baseURL}/r/${site}/${slug}.json`),
        ).toBeVisible();
        await expect(page.getByText("Loading preview…")).toHaveCount(0);
        await audit(page);
        await page.getByRole("button", { name: "Source", exact: true }).click();
        const preview = page.locator("#preview");
        const native = item.files.some((file) => file.path.endsWith("/internal/native.ts"));
        if (native) {
          expect(item.dependencies).toEqual([]);
          await expect(preview.getByText(/Uses React Native only/)).toBeVisible();
        } else
          await expect(
            preview.getByText(`npm install ${item.dependencies.join(" ")}`, { exact: true }),
          ).toBeVisible();
        await expect(preview.locator(".source-path")).toHaveText(
          `components/idiom/${site}/${slug}.tsx`,
        );
        await expect(page.getByRole("button", { name: `${slug}.tsx`, exact: true })).toBeVisible();
        await expect(
          page.getByText(`export const ${item.title} =`, { exact: false }),
        ).toBeVisible();
        if (native) {
          await preview.getByRole("button", { name: "internal/native.ts" }).click();
          await expect(preview.locator(".source-path")).toHaveText(
            "components/idiom/id/internal/native.ts",
          );
          await expect(
            preview.getByText("function useReducedMotion", { exact: false }),
          ).toBeVisible();
          await expect(preview.getByRole("button", { name: /\.css$/ })).toHaveCount(0);
          continue;
        }
        await page.getByRole("button", { name: "theme.css" }).click();
        await expect(page.getByText(`--${site}-surface: var(--idiom-surface, #fff)`)).toBeVisible();
        await expect(page.getByRole("button", { name: "semantic.css" })).toBeVisible();
        await expect(page.getByRole("button", { name: "custom.css" })).toBeVisible();
        await page.getByRole("button", { name: "utils.ts" }).click();
        await expect(preview.locator(".source-path")).toHaveText("components/idiom/lib/utils.ts");
        await expect(page.getByText("function cn(")).toBeVisible();
      }
    });
  }
}

test("search, dialog focus wrap and keyboard dismissal", async ({ page }) => {
  await page.goto("/cf/overview");
  await page.keyboard.press("Control+k");
  const search = page.getByRole("textbox", { name: "Find a page" });
  await search.fill("dialog");
  await search.press("Enter");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Dialog");
  const picker = page.getByRole("button", { name: /switch collection/i });
  await picker.click();
  await expect(
    page
      .getByRole("navigation", { name: "Documentation" })
      .getByRole("link", { name: "Cloudflare" }),
  ).toHaveAttribute("href", "/cf/dialog");
  await page.keyboard.press("Escape");
  await expect(picker).toBeFocused();
  const trigger = page.getByRole("button", { name: "Open dialog" });
  await trigger.press("Enter");
  const popup = page.getByRole("dialog", { name: "Enable caching?" });
  const close = popup.getByRole("button", { name: "Close dialog" });
  await expect(close).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(popup.getByRole("button", { name: "Enable caching" })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(close).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
});

test("mobile navigation and theme survive a reload", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 720 });
  await page.goto("/cf/overview");
  await page.getByRole("button", { name: "Switch to dark mode" }).click();
  await page.getByRole("button", { name: "Open navigation" }).click();
  await page.getByRole("dialog").getByRole("link", { name: "Input", exact: true }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Input");
  await page.reload();
  await expect(page.getByRole("button", { name: "Switch to light mode" })).toBeVisible();
  await page.getByRole("textbox", { name: "Domain name" }).fill("example.org");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(360);
});

test("section links survive a reload and track the filtered gallery", async ({ page }) => {
  await page.goto("/cf/overview");
  const outline = page.getByRole("navigation", { name: "On this page" });
  const forms = outline.getByRole("link", { name: "Forms" });
  await forms.click();
  await expect(page).toHaveURL(/\/cf\/overview\/forms$/);
  await page.reload();
  await expect(forms).toHaveAttribute("aria-current", "location");
  await expect(
    page.getByRole("main").getByRole("heading", { name: "Forms", level: 2 }),
  ).toBeInViewport();
  await outline.getByRole("link", { name: "Components" }).click();
  await page.getByRole("combobox", { name: "Filter components" }).click();
  await page.getByRole("option", { name: "Charts", exact: true }).click();
  await expect(forms).toHaveCount(0);
  await expect(outline.getByRole("link", { name: "Charts" })).toBeVisible();
});

test("copy page includes usage and props, and copy link keeps the section", async ({
  page,
  context,
  baseURL,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/cf/button/usage");
  const clipboard = () => page.evaluate(() => navigator.clipboard.readText());
  await page.getByRole("button", { name: "Copy page link" }).click();
  await expect.poll(clipboard).toBe(`${baseURL}/cf/button/usage`);
  await page.getByRole("button", { name: "Copy page", exact: true }).click();
  await expect.poll(clipboard).toContain("## Usage");
  const text = await clipboard();
  expect(text).toContain(`npx shadcn add ${baseURL}/r/cf/button.json`);
  expect(text).toContain('import { Button } from "@/components/idiom/cf/button"');
  expect(text).toContain("## Props");
  expect(text).toContain("disabled | boolean | false");
  expect(text).toContain('<Button type="submit">Save changes</Button>');
  expect(text).not.toContain("Cancel");
});

test("mobile outline jumps to guide sections and collapses", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 720 });
  await page.goto("/cf/installation");
  const toggle = page.getByRole("button", { name: "On this page" });
  await toggle.click();
  await page.getByRole("link", { name: "Copy files manually" }).click();
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await expect(page.getByRole("heading", { name: "Copy files manually" })).toBeInViewport();
  await audit(page);
});

test("manual installs copy the registry dependencies and nested source verbatim", async ({
  page,
  context,
  request,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.setViewportSize({ width: 320, height: 740 });
  const item = await (await request.get("/r/id/console-sidebar.json")).json();
  await page.goto("/id/console-sidebar");
  const preview = page.locator("#preview");
  await preview.getByRole("button", { name: "Source", exact: true }).click();
  const read = () => page.evaluate(() => navigator.clipboard.readText());
  await preview.getByRole("button", { name: "Copy dependencies" }).click();
  await expect.poll(read).toBe(`npm install ${item.dependencies.join(" ")}`);
  const destination = "components/idiom/id/internal/navigation.tsx";
  await preview.getByRole("button", { name: "internal/navigation.tsx", exact: true }).click();
  await expect(preview.locator(".source-path")).toHaveText(destination);
  await preview.getByRole("button", { name: `Copy ${destination}` }).click();
  const file = item.files.find((entry: { target: string }) => entry.target === `@${destination}`);
  await expect.poll(read).toBe(file.content);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});

test("guide snippets and source files wrap without nested scrollbars", async ({ page }) => {
  const main = page.getByRole("main");
  for (const width of [1280, 360]) {
    await page.setViewportSize({ width, height: 720 });
    await page.goto("/cf/installation");
    await expect(main.locator("pre").filter({ hasText: "schema.json" })).toBeVisible();
    await checkSnippets();
    await page.goto("/cf/button");
    await page.getByRole("button", { name: "Source", exact: true }).click();
    for (const file of ["button.tsx", "theme.css", "semantic.css", "custom.css", "utils.ts"]) {
      await page.getByRole("button", { name: file, exact: true }).click();
      if (file === "semantic.css") {
        await expect(main.locator(".source-path + .snippet pre")).toContainText(
          "--color-cf-primary: var(--cf-primary)",
        );
      }
      await checkSnippets();
    }
  }

  async function checkSnippets() {
    for (const block of await main.locator("pre").all()) {
      expect(
        await block.evaluate(
          (node) =>
            node.scrollHeight === node.clientHeight && node.scrollWidth === node.clientWidth,
        ),
      ).toBe(true);
    }
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
    ).toBe(true);
  }
});

test("semantic utilities track both themes and local token overrides", async ({ page }) => {
  await page.goto("/cf/theming");
  const label = page.getByText("DNS records", { exact: true });
  await expect(label).toHaveCSS("color", "rgb(80, 86, 98)");
  await audit(page);
  await page.getByRole("button", { name: "Switch to dark mode" }).click();
  await expect(label).toHaveCSS("color", "rgb(160, 160, 160)");
  await audit(page);
  await page.getByRole("main").evaluate((node) => node.style.setProperty("--cf-muted", "#aabbcc"));
  await expect(label).toHaveCSS("color", "rgb(170, 187, 204)");
});

test("the picker falls back to the site ID if the logo is unavailable", async ({ page }) => {
  await page.route("https://cdn.simpleicons.org/**", (route) => route.abort());
  await page.goto("/cf/theming");
  const picker = page.getByRole("button", { name: /switch collection/i });
  await expect(picker.getByText("cf", { exact: true })).toBeVisible();
  await picker.click();
  await expect(page.getByRole("link", { name: "Cloudflare", exact: true })).toHaveAttribute(
    "href",
    "/cf/theming",
  );
});

test("switching collections preserves shared pages and falls back to a valid overview", async ({
  page,
}) => {
  await page.goto("/cf/dialog");
  const picker = page.getByRole("button", { name: /switch collection/i });
  await picker.click();
  await page.getByRole("link", { name: "Vercel", exact: true }).click();
  await expect(page).toHaveURL(/\/vc\/dialog$/);
  await expect(page.getByText(/npx shadcn add .*\/r\/vc\/dialog.json/)).toBeVisible();
  const trigger = page.getByRole("button", { name: "Open dialog" });
  await trigger.press("Enter");
  await expect(page.getByRole("dialog", { name: "Promote to production?" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
  await page.goto("/cf/date-range-picker");
  await picker.click();
  await page.getByRole("link", { name: "Vercel", exact: true }).click();
  await expect(page).toHaveURL(/\/vc\/overview$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Components");
});

test("Vercel previews accept keyboard input on mobile in both themes", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto("/vercel/overview");
  const deploy = page.getByRole("button", { name: "Deploy", exact: true });
  await deploy.press("Enter");
  await expect(page.getByRole("button", { name: "Deployed", exact: true })).toBeDisabled();
  await page.getByRole("button", { name: "Undo" }).click();
  await expect(deploy).toBeEnabled();
  await page.getByRole("button", { name: "Switch to dark mode" }).click();
  const toggle = page.getByRole("switch", { name: "Deployment protection" });
  await toggle.press("Space");
  await expect(toggle).not.toBeChecked();
  await page.getByRole("tab", { name: "Production" }).press("ArrowRight");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("tabpanel", { name: "Preview" })).toHaveText("3 preview deployments");
  // Measure contrast after the light and dark button colors finish swapping.
  await expect(deploy).toHaveCSS("background-color", "rgb(237, 237, 237)");
  await audit(page);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(360);
  await page.goto("/vc/theming");
  await expect(page.getByText("DNS records", { exact: true })).toHaveCSS(
    "color",
    "rgb(161, 161, 161)",
  );
  await expect(page.getByText(/rounded-vc/).first()).toBeVisible();
});

test("the compact sidebar exposes the active category after keyboard search", async ({ page }) => {
  await page.goto("/cf/overview");
  const nav = page.getByRole("navigation", { name: "Documentation" });
  const range = nav.getByRole("link", { name: "DateRangePicker" });
  await expect(range).toBeHidden();
  await nav.getByText("Forms", { exact: true }).press("Enter");
  await expect(range).toBeVisible();
  await nav.getByText("Forms", { exact: true }).press("Enter");
  await expect(range).toBeHidden();
  await page.keyboard.press("Control+k");
  const search = page.getByRole("textbox", { name: "Find a page" });
  await search.fill("date range");
  await search.press("Enter");
  await expect(range).toHaveAttribute("aria-current", "page");
  await expect(range).toBeVisible();
});

test("multi-word sections scroll, survive reload and accept old links", async ({ page }) => {
  await page.goto("/#/id/overview/developer%20tools");
  await expect(page).toHaveURL("/id/overview/developer-tools");
  const outline = page.getByRole("navigation", { name: "On this page" });
  const tools = outline.getByRole("link", { name: "Developer tools" });
  const blocks = outline.getByRole("link", { name: "Building blocks" });
  await expect(tools).toHaveAttribute("aria-current", "location");
  await blocks.click();
  await expect(page).toHaveURL("/id/overview/building-blocks");
  await expect(blocks).toHaveAttribute("aria-current", "location");
  await page.reload();
  await expect(page.getByRole("heading", { name: "Building blocks", level: 2 })).toBeInViewport();
  await tools.click();
  await expect(page).toHaveURL("/id/overview/developer-tools");
  await expect(tools).toHaveAttribute("aria-current", "location");
  await page.getByRole("combobox", { name: "Filter components" }).click();
  await page.getByRole("option", { name: "Interactions", exact: true }).click();
  await expect(page).toHaveURL("/id/overview");
  await expect(tools).toHaveCount(0);
});

test("search supports collection names, IDs and keyboard result selection", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Control+k");
  const modal = page.getByRole("dialog", { name: "Search docs" });
  const search = modal.getByRole("textbox");
  const results = modal.getByRole("link");
  for (const query of ["vercel button", "button vercel", "vc-button"]) {
    await search.fill(query);
    await expect(results).toHaveCount(1);
    await expect(results).toHaveAttribute("href", "/vc/button");
  }
  await search.fill("themes");
  await expect(results).toHaveAttribute("href", "/id/theming");
  await search.fill("date range");
  await search.press("ArrowDown");
  await expect(results.first()).toBeFocused();
  await page.keyboard.press("ArrowUp");
  await expect(search).toBeFocused();
  await search.press("ArrowDown");
  await page.keyboard.press("ArrowDown");
  await expect(results.nth(1)).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(modal).toBeHidden();
  await expect(page).toHaveURL("/cf/date-range-picker");
  await page.keyboard.press("Control+k");
  await search.fill("date range cloudflare");
  await expect(results).toHaveAttribute("href", "/cf/date-range-picker");
  await search.fill("vc date range");
  await expect(modal).toContainText("No pages found.");
});

test("legacy deep links and copied paths stay on the requested design", async ({ page }) => {
  await page.goto("/?ref=guide#/cloudflare/button/usage");
  await expect(page).toHaveURL("/cf/button/usage?ref=guide");
  await expect(page.locator("#usage")).toBeInViewport();
  await expect(page.locator('a[href^="#/"]')).toHaveCount(0);
  await page.goto("/vc/playground/install");
  await expect(page.locator("#install")).toBeInViewport();
  await page.reload();
  await expect(page.locator("#install")).toBeInViewport();
});

test("agent instructions copy as chat text and download as a complete skill", async ({
  context,
  page,
  request,
}) => {
  const { readFile } = await import("node:fs/promises");
  const file = await readFile("skills/idiom-ui/SKILL.md", "utf8");
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/vc/button");
  await page.keyboard.press("Control+k");
  const search = page.getByRole("textbox", { name: "Find a page" });
  await search.fill("ai agent");
  await search.press("Enter");
  await expect(page).toHaveURL("/vc/installation/ai-skill");
  await expect(page.getByRole("heading", { name: "AI skill" })).toBeInViewport();
  await page.getByRole("button", { name: "Copy for chat" }).press("Enter");
  const body = file.slice(file.indexOf("# Build")).trim();
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toBe(body);
  const pending = page.waitForEvent("download");
  await page.getByRole("link", { name: "Download SKILL.md" }).click();
  const downloaded = await pending;
  expect(downloaded.suggestedFilename()).toBe("SKILL.md");
  expect(await readFile(await downloaded.path(), "utf8")).toBe(file);
  expect(await (await request.get("/SKILL.md")).text()).toBe(file);
});

test("when clipboard access fails the agent instructions are selectable on a phone", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 780 });
  await page.addInitScript(() =>
    Object.defineProperty(navigator, "clipboard", { value: undefined }),
  );
  await page.goto("/id/installation/ai-skill");
  await page.getByRole("button", { name: "Switch to dark mode" }).click();
  await page.getByRole("button", { name: "Copy for chat" }).click();
  const preview = page.locator(".skill-preview pre");
  await expect(preview).toBeVisible();
  await expect(preview).toContainText("/r/cf/button.json");
  expect(await preview.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true);
  await audit(page);
});
