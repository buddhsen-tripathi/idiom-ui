import { expect, test } from "@playwright/test";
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

  await expect(page.getByRole("button", { name: /Switch collection/ })).toHaveCount(0);
  await expect(page.locator('a[href^="/cf/"], a[href^="/vc/"]')).toHaveCount(0);
});

test("the repository link survives unavailable star data on small phones", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.route("https://api.github.com/repos/**", (route) => route.fulfill({ status: 403 }));
  await page.goto("/id/playground");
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
  await page.goto("/id/theming");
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
  await expect(page).toHaveURL("/id/theming");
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

const items = registry.items.filter(
  (item) => item.name !== "id-kit" && !item.name.startsWith("id-icon-"),
);
for (const theme of ["light", "dark"]) {
  test(`all Idiom ${theme} previews are accessible and link to installable source`, async ({
    page,
    baseURL,
  }) => {
    test.setTimeout(120_000);
    await page.goto("/id/overview");
    await page.addStyleTag({ content: "* { transition: none !important; }" });
    if (theme === "dark") await page.getByRole("button", { name: "Switch to dark mode" }).click();
    await expect(page.getByRole("article")).toHaveCount(items.length);
    await audit(page);
    for (const item of items) {
      const slug = item.name.slice(3);
      const navigation = page.getByRole("navigation", { name: "Documentation" });
      const collapsed = navigation.locator("details:not([open])").filter({
        has: page.locator(`a[href="/id/${slug}"]`),
      });
      if (await collapsed.count()) await collapsed.locator("summary").click();
      await navigation.getByRole("link", { name: item.title, exact: true }).click();
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(item.title);
      await expect(page.getByText(`npx shadcn add ${baseURL}/r/id/${slug}.json`)).toBeVisible();
      await expect(page.getByText("Loading preview…")).toHaveCount(0);
      await audit(page);
      if (theme === "dark") continue;
      await page.getByRole("button", { name: "Source", exact: true }).click();
      const preview = page.locator("#preview");
      const native = item.files.some((file) => file.path.endsWith("/internal/native.ts"));
      if (native) {
        await expect(preview.getByText(/Uses React Native only/)).toBeVisible();
      } else {
        await expect(
          preview.getByText(`npm install ${item.dependencies.join(" ")}`, { exact: true }),
        ).toBeVisible();
      }
      await expect(preview.locator(".source-path")).toHaveText(`components/idiom/id/${slug}.tsx`);
      await expect(page.getByRole("button", { name: `${slug}.tsx`, exact: true })).toBeVisible();
      await expect(page.getByText(`export const ${item.title} =`, { exact: false })).toBeVisible();
    }
  });
}

test("search, dialog focus wrap and keyboard dismissal", async ({ page }) => {
  await page.goto("/id/overview");
  await page.keyboard.press("Control+k");
  const search = page.getByRole("textbox", { name: "Find a page" });
  await search.fill("dialog");
  await search.press("Enter");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Dialog");
  const trigger = page.getByRole("button", { name: "Publish", exact: true });
  await trigger.press("Enter");
  const popup = page.getByRole("dialog", { name: "Publish release notes?" });
  const close = popup.getByRole("button", { name: "Close dialog" });
  await expect(close).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(popup.getByRole("button", { name: "Publish notes" })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(close).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
});

test("mobile navigation and theme survive a reload", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 720 });
  await page.goto("/id/overview");
  await page.getByRole("button", { name: "Switch to dark mode" }).click();
  await page.getByRole("button", { name: "Open navigation" }).click();
  await page.getByRole("dialog").getByText("Building blocks", { exact: true }).click();
  await page.getByRole("dialog").getByRole("link", { name: "PixelAvatar", exact: true }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("PixelAvatar");
  await page.reload();
  await expect(page.getByRole("button", { name: "Switch to light mode" })).toBeVisible();
  await page.getByRole("textbox", { name: "Team name" }).fill("example.org");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(360);
});

test("copy page includes usage and props, and copy link keeps the section", async ({
  page,
  context,
  baseURL,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/id/button/usage");
  const clipboard = () => page.evaluate(() => navigator.clipboard.readText());
  await page.getByRole("button", { name: "Copy page link" }).click();
  await expect.poll(clipboard).toBe(`${baseURL}/id/button/usage`);
  await page.getByRole("button", { name: "Copy page", exact: true }).click();
  await expect.poll(clipboard).toContain("## Usage");
  const text = await clipboard();
  expect(text).toContain(`npx shadcn add ${baseURL}/r/id/button.json`);
  expect(text).toContain('import { Button } from "@/components/idiom/id/button"');
  expect(text).toContain("## Props");
  expect(text).toContain("disabled | boolean | false");
  expect(text).toContain("Publish release");
});

test("mobile outline jumps to guide sections and collapses", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 720 });
  await page.goto("/id/installation");
  const toggle = page.getByRole("button", { name: "On this page" });
  const title = await page.getByRole("heading", { level: 1 }).boundingBox();
  const bar = await toggle.boundingBox();
  if (!title || !bar) throw new Error("Missing title or outline");
  expect(bar.y).toBeGreaterThan(title.y + title.height);
  await toggle.press("Enter");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Escape");
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await expect(toggle).toBeFocused();
  await toggle.click();
  await page.getByRole("heading", { level: 1 }).click();
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await toggle.click();
  await page.getByRole("link", { name: "Copy files manually" }).click();
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await expect(toggle).toHaveText("Copy files manually");
  await expect(toggle).toBeInViewport();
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
  expect(await preview.locator(".source-path + .snippet pre").textContent()).toBe(file.content);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});

test("guide snippets and source files wrap without nested scrollbars", async ({ page }) => {
  const main = page.getByRole("main");
  for (const width of [1280, 360]) {
    await page.setViewportSize({ width, height: 720 });
    await page.goto("/id/installation");
    await expect(main.locator("pre").filter({ hasText: "schema.json" })).toBeVisible();
    await checkSnippets();
    await page.goto("/id/button");
    await page.getByRole("button", { name: "Source", exact: true }).click();
    for (const file of ["button.tsx", "theme.css", "semantic.css", "custom.css", "utils.ts"]) {
      await page.getByRole("button", { name: file, exact: true }).click();
      if (file === "semantic.css") {
        await expect(main.locator(".source-path + .snippet pre")).toContainText(
          "--color-id-primary: var(--id-primary)",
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
  await page.goto("/id/theming");
  const label = page.getByText("DNS records", { exact: true });
  await expect(label).toHaveCSS("color", "rgb(100, 96, 88)");
  await audit(page);
  await page.getByRole("button", { name: "Switch to dark mode" }).click();
  await expect(label).toHaveCSS("color", "rgb(161, 161, 161)");
  await audit(page);
  await page.getByRole("main").evaluate((node) => node.style.setProperty("--id-muted", "#aabbcc"));
  await expect(label).toHaveCSS("color", "rgb(170, 187, 204)");
});

test("the compact sidebar exposes the active category after keyboard search", async ({ page }) => {
  await page.goto("/id/overview");
  const nav = page.getByRole("navigation", { name: "Documentation" });
  const range = nav.getByRole("link", { name: "DateRangePicker" });
  await expect(range).toBeHidden();
  await nav.getByText("Interactions", { exact: true }).press("Enter");
  await expect(range).toBeVisible();
  await nav.getByText("Interactions", { exact: true }).press("Enter");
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
  await page.getByRole("button", { name: "List view" }).click();
  await expect(page.getByRole("article")).toHaveCount(4);
  await page.getByRole("main").getByRole("link", { name: "DateRangePicker", exact: true }).click();
  await expect(page).toHaveURL("/id/date-range-picker");
});

test("search stays in Idiom and supports keyboard result selection", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Control+k");
  const modal = page.getByRole("dialog", { name: "Search docs" });
  const search = modal.getByRole("textbox");
  const results = modal.getByRole("link");
  for (const query of ["vercel button", "cf-button", "date range cloudflare"]) {
    await search.fill(query);
    await expect(modal).toContainText("No pages found.");
  }
  await search.fill("themes");
  await expect(results).toHaveAttribute("href", "/id/theming");
  await search.fill("animated svg");
  await search.press("ArrowDown");
  await expect(results.first()).toBeFocused();
  await page.keyboard.press("ArrowUp");
  await expect(search).toBeFocused();
  await search.press("ArrowDown");
  await page.keyboard.press("Enter");
  await expect(modal).toBeHidden();
  await expect(page).toHaveURL("/id/icons");
});

test("agent instructions copy as chat text and download as a complete skill", async ({
  context,
  page,
  request,
}) => {
  const { readFile } = await import("node:fs/promises");
  const file = await readFile("skills/idiom-ui/SKILL.md", "utf8");
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/id/button");
  await page.keyboard.press("Control+k");
  const search = page.getByRole("textbox", { name: "Find a page" });
  await search.fill("ai agent");
  await search.press("Enter");
  await expect(page).toHaveURL("/id/installation/ai-skill");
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
  await expect(preview).toContainText("/r/id/button.json");
  expect(await preview.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true);
  await audit(page);
});
