import { expect, test } from "@playwright/test";
import { audit } from "./accessibility";

test("the gallery filters by category and preserves the selection in list view", async ({
  page,
}) => {
  await page.goto("/#/cf/overview");
  await page.getByRole("combobox", { name: "Filter components" }).selectOption({ label: "Forms" });
  const main = page.getByRole("main");
  await expect(main.getByRole("article")).toHaveCount(15);
  await page.getByRole("button", { name: "List view" }).click();
  await expect(main.getByRole("article")).toHaveCount(15);
  await main.getByRole("link", { name: "TagInput" }).click();
  await expect(page).toHaveURL(/#\/cf\/tag-input$/);
  const field = page.getByRole("textbox", { name: "Project tags" });
  await field.fill("assets");
  await field.press("Enter");
  await expect(page.getByRole("button", { name: "Remove assets" })).toBeVisible();
  await field.press("Backspace");
  await expect(page.getByRole("button", { name: "Remove assets" })).toHaveCount(0);
});

test("suggestions, drop-down actions and commands support keyboard selection", async ({ page }) => {
  await page.goto("/#/cf/autocomplete");
  const city = page.getByLabel("Find a city");
  await city.fill("Ber");
  await expect(page.getByRole("option", { name: "Berlin" })).toBeVisible();
  await audit(page);
  await city.press("ArrowDown");
  await city.press("Enter");
  await expect(city).toHaveValue("Berlin");
  await city.fill("Lon");
  await page.getByRole("option", { name: "London" }).click();
  await expect(city).toHaveValue("London");
  await city.fill("Pa");
  await expect(page.getByRole("option", { name: "Paris" })).toBeVisible();
  await city.press("Escape");
  await expect(city).toHaveValue("Pa");
  await city.fill("Par");
  await city.press("Tab");
  await expect(page.getByRole("listbox")).toHaveCount(0);
  await page.goto("/#/cf/combobox");
  const region = page.getByLabel("Data region");
  await region.fill("Asia");
  await expect(page.getByRole("option", { name: "Asia Pacific" })).toBeVisible();
  await audit(page);
  await page.getByRole("heading", { level: 1 }).click();
  await expect(page.getByRole("listbox")).toHaveCount(0);
  await region.fill("Eu");
  await page.getByRole("option", { name: "Europe" }).click();
  await expect(region).toHaveValue("Europe");
  await region.fill("Asia");
  await expect(page.getByRole("option", { name: "Asia Pacific" })).toBeVisible();
  await region.press("Escape");
  await expect(region).toHaveValue("Europe");
  await expect(page.getByRole("listbox")).toHaveCount(0);
  await page.goto("/#/cf/dropdown");
  await page.getByRole("button", { name: "Staging" }).press("ArrowDown");
  await expect(page.getByRole("menu")).toBeVisible();
  await expect(page.getByRole("menuitem", { name: "Development" })).toBeFocused();
  await audit(page);
  await page.keyboard.press("End");
  await expect(page.getByRole("menuitem", { name: "Production" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("button", { name: "Production" })).toBeFocused();
  await page.goto("/#/cf/command-palette");
  await page.getByRole("button", { name: "Find a command" }).click();
  const search = page.getByRole("combobox", { name: "Search commands" });
  await audit(page);
  await search.press("ArrowDown");
  await search.press("Enter");
  await expect(page).toHaveURL(/#\/cf\/command-palette$/);
  await expect(page.getByText("Environment · Staging", { exact: true })).toBeVisible();
});

test("toolbar roving focus and tab panel activation", async ({ page }) => {
  await page.goto("/#/cf/toolbar");
  const day = page.getByRole("button", { name: "24h" });
  await expect(day).toHaveAttribute("aria-pressed", "true");
  await day.press("ArrowRight");
  await expect(page.getByRole("button", { name: "7d" })).toBeFocused();
  await page.keyboard.press("Space");
  await expect(page.getByText("Last 7d")).toBeVisible();
  await expect(day).toHaveAttribute("aria-pressed", "false");
  await expect(page.getByRole("button", { name: "7d" })).toHaveAttribute("aria-pressed", "true");
  await page.goto("/#/cf/tabs");
  await page.getByRole("tab", { name: "Requests" }).press("ArrowRight");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("tabpanel", { name: "Cached" })).toHaveText("18,103 cache hits");
});

test("popover, tooltip and layer dialog dismiss on Escape", async ({ page }) => {
  await page.goto("/#/cf/popover");
  await page.getByRole("button", { name: "Cache details" }).click();
  const message = page.getByText("Cached assets expire after four hours.", { exact: true });
  await expect(message).toBeVisible();
  await audit(page);
  await page.keyboard.press("Escape");
  await expect(message).toHaveCount(0);
  await page.getByRole("heading", { level: 1 }).hover();
  await page.goto("/#/cf/tooltip");
  await page.getByRole("button", { name: "What is TTL?" }).hover();
  await expect(page.getByRole("tooltip")).toBeVisible();
  await audit(page);
  await page.keyboard.press("Escape");
  await expect(page.getByRole("tooltip")).toHaveCount(0);
  await page.goto("/#/cf/layer-dialog");
  const open = page.getByRole("button", { name: "Review settings" });
  await open.click();
  await expect(page.getByRole("dialog", { name: "Cache settings" })).toBeVisible();
  await audit(page);
  await page.keyboard.press("Escape");
  await expect(open).toBeFocused();
});

test("destructive confirmation requires the exact name and resets on cancel", async ({ page }) => {
  await page.goto("/#/cf/delete-resource");
  const open = page.getByRole("button", { name: "Delete example" });
  await open.click();
  const dialog = page.getByRole("dialog");
  const confirm = dialog.getByRole("button", { name: "Delete", exact: true });
  const field = dialog.getByRole("textbox");
  await field.fill("Demo");
  await expect(confirm).toBeDisabled();
  await audit(page);
  await dialog.getByRole("button", { name: "Cancel" }).click();
  await open.click();
  await expect(field).toHaveValue("");
  await field.fill("demo");
  await confirm.click();
  await expect(page.getByRole("button", { name: "Restore example" })).toBeVisible();
});

test("old collection routes resolve and new snippets use cf", async ({ page, request }) => {
  await page.goto("/#/cloudflare/button");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Button");
  await expect(page.getByText(/npx shadcn add .*\/r\/cf\/button.json/)).toBeVisible();
  const legacy = await request.get("/r/cloudflare/button.json");
  const canonical = await request.get("/r/cf/button.json");
  expect(await legacy.json()).toEqual(await canonical.json());
});

test("switch retains a visible thumb in both states and responds to Space", async ({ page }) => {
  await page.goto("/#/cf/switch");
  await page.getByRole("button", { name: "Switch to dark mode" }).click();
  const control = page.getByRole("switch", { name: "Enable caching" });
  await expect(control).toBeChecked();
  await expect(control).toHaveCSS("width", "42px");
  await expect(control).toHaveCSS("height", "22px");
  const thumb = () => control.evaluate((node) => getComputedStyle(node, "::after").backgroundColor);
  await expect.poll(thumb).toBe("rgb(142, 197, 255)");
  await control.press("Space");
  await expect(control).not.toBeChecked();
  await expect.poll(thumb).toBe("rgb(29, 29, 29)");
});

test("the time series stacks the metric above the plot on narrow screens", async ({ page }) => {
  await page.goto("/#/cf/timeseries-chart");
  const figure = page.getByRole("figure");
  await expect(figure).toBeVisible();
  const layout = () =>
    figure.evaluate((node) => {
      const caption = node.querySelector("figcaption")?.getBoundingClientRect();
      const plot = node.querySelector("svg")?.getBoundingClientRect();
      if (!caption || !plot) throw new Error("Missing chart caption or plot");
      return { stacked: caption.bottom < plot.top, fits: node.scrollWidth === node.clientWidth };
    });
  await expect.poll(layout).toEqual({ stacked: false, fits: true });
  await page.setViewportSize({ width: 360, height: 720 });
  await expect.poll(layout).toEqual({ stacked: true, fits: true });
});

for (const mode of ["light", "dark"]) {
  test(`custom pickers handle keyboard selection and dismissal in ${mode} mode`, async ({
    page,
  }) => {
    if (mode === "dark") await page.setViewportSize({ width: 360, height: 780 });
    await page.goto("/#/cf/select");
    if (mode === "dark") await page.getByRole("button", { name: "Switch to dark mode" }).click();
    const select = page.getByRole("combobox", { name: "Cache duration" });
    await select.press("Enter");
    const selected = page.getByRole("option", { name: "1 hour" });
    const next = page.getByRole("option", { name: "4 hours" });
    await expect(selected).toBeFocused();
    await expect(selected).toHaveAttribute("aria-selected", "true");
    await page.keyboard.press("ArrowDown");
    await expect(next).toBeFocused();
    await expect(selected).toHaveAttribute("aria-selected", "true");
    await audit(page);
    await page.keyboard.press("Enter");
    await expect(select).toHaveText("4 hours");
    await expect(select).toBeFocused();
    await select.click();
    await page.getByRole("option", { name: "1 day" }).hover();
    await page.keyboard.press("Escape");
    await expect(select).toHaveText("4 hours");

    await page.goto("/#/cf/date-picker");
    const trigger = page.getByRole("button", { name: /Start date/ });
    await trigger.press("Enter");
    const calendar = page.getByRole("dialog", { name: "Choose date" });
    const day = (name: string) => calendar.getByRole("button", { name, exact: true });
    await expect(day("June 1, 2026")).toBeFocused();
    await audit(page);
    await page.keyboard.press("ArrowLeft");
    await expect(day("May 31, 2026")).toBeFocused();
    await page.keyboard.press("PageDown");
    await expect(day("June 30, 2026")).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(trigger).toHaveText("June 30, 2026");
    await expect(trigger).toBeFocused();
    await trigger.click();
    await day("Previous month").click();
    await expect(day("May 30, 2026")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(trigger).toHaveText("June 30, 2026");
    await trigger.click();
    await day("Clear").click();
    await expect(trigger).toHaveText("Choose date");
    await expect(calendar).toHaveCount(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
  });
}

test("analytics ranges stage edits, convert times, and apply only on confirmation", async ({
  browser,
}) => {
  const page = await browser.newPage({
    timezoneId: "America/New_York",
    viewport: { width: 1350, height: 1050 },
  });
  await page.clock.setFixedTime(new Date("2026-06-20T17:15:00Z"));
  await page.goto("/#/cf/date-range-picker");
  const trigger = page.locator(".canvas").getByRole("button");
  await trigger.click();
  const panel = page.getByRole("dialog", { name: "Date range" });
  const start = panel.getByLabel("Start", { exact: true });
  const end = panel.getByLabel("End", { exact: true });
  const apply = panel.getByRole("button", { name: "Apply" });
  await expect(start).toHaveValue("2026-06-19 13:15");
  await expect(end).toHaveValue("2026-06-20 13:15");
  await audit(page);
  await panel.getByRole("button", { name: "Last 7 days" }).click();
  await expect(start).toHaveValue("2026-06-13 13:15");
  await page.keyboard.press("Escape");
  await expect(trigger).toHaveText("Last 24 hours");
  await trigger.click();
  const search = panel.getByRole("textbox", { name: "Custom range" });
  await search.fill("3h");
  await expect(panel.getByRole("button", { name: "Last 3 hours" })).toBeVisible();
  await search.press("Enter");
  await expect(start).toHaveValue("2026-06-20 10:15");
  await apply.click();
  await expect(trigger).toHaveText("Last 3 hours");
  await trigger.click();
  await panel.getByRole("button", { name: "June 6, 2026" }).click();
  await panel.getByRole("button", { name: "June 9, 2026" }).click();
  await expect(start).toHaveValue("2026-06-06 00:00");
  await expect(end).toHaveValue("2026-06-09 23:59");
  await expect(panel.getByRole("button", { name: "June 7, 2026" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await end.fill("2026-06-04 09:15");
  await expect(apply).toBeDisabled();
  await end.fill("2026-06-31 09:15");
  await expect(apply).toBeDisabled();
  await end.fill("2026-06-09 09:15");
  await panel.getByRole("combobox", { name: "Time zone" }).click();
  await page.getByRole("option", { name: /Universal Time/ }).click();
  await expect(start).toHaveValue("2026-06-06 04:00");
  await expect(end).toHaveValue("2026-06-09 13:15");
  await apply.click();
  await expect(trigger).toHaveText("2026-06-06 04:00 – 2026-06-09 13:15");
  await expect(trigger).toBeFocused();
  await page.close();
});

test("range picker fits a phone and accepts typed durations", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto("/#/cf/date-range-picker");
  await page.getByRole("button", { name: "Switch to dark mode" }).click();
  const trigger = page.locator(".canvas").getByRole("button");
  await trigger.click();
  const panel = page.getByRole("dialog", { name: "Date range" });
  await expect(panel).toBeInViewport({ ratio: 1 });
  await audit(page);
  await panel.getByRole("textbox", { name: "Custom range" }).fill("30 minutes");
  await panel.getByRole("button", { name: "Apply" }).click();
  await expect(trigger).toHaveText("Last 30 minutes");
});

test("page entry clamps, cancels and supports jumping to either boundary", async ({ page }) => {
  await page.goto("/#/cf/pagination");
  const input = page.getByRole("textbox", { name: "Page number" });
  await expect(input).toHaveValue("2");
  await input.fill("999");
  await input.press("Enter");
  await expect(input).toHaveValue("12");
  await expect(page.getByRole("button", { name: "Next page" })).toBeDisabled();
  await input.fill("3");
  await input.press("Escape");
  await expect(input).toHaveValue("12");
  await input.fill("5");
  await input.press("Tab");
  await expect(input).toHaveValue("5");
  await page.getByRole("button", { name: "First page" }).click();
  await expect(input).toHaveValue("1");
  await expect(page.getByRole("button", { name: "Previous page" })).toBeDisabled();
  await page.getByRole("button", { name: "Last page" }).click();
  await expect(input).toHaveValue("12");
});

test("command palette keeps pointer, keyboard and filtered results in sync", async ({ page }) => {
  await page.goto("/#/cf/command-palette");
  const open = page.getByRole("button", { name: "Find a command" });
  await open.click();
  const input = page.getByRole("combobox", { name: "Search commands" });
  const staging = page.getByRole("option", { name: "Switch to Staging" });
  await staging.hover();
  await expect(staging).toHaveAttribute("aria-selected", "true");
  await input.press("ArrowUp");
  await expect(staging).toHaveAttribute("aria-selected", "false");
  await input.fill("missing");
  await expect(page.getByText("No matching commands")).toBeVisible();
  await input.fill("staging");
  await expect(staging).toHaveAttribute("aria-selected", "true");
  await input.press("Escape");
  await expect(open).toBeFocused();
  await open.press("Enter");
  await expect(input).toHaveValue("");
  await expect(page.getByRole("option")).toHaveCount(3);
});

test("native controls, grouped actions and dismissible feedback update on keyboard use", async ({
  page,
}) => {
  await page.goto("/#/cf/button-group");
  const day = page.getByRole("button", { name: "Day", exact: true });
  await day.press("Space");
  await expect(day).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("button", { name: "Week" })).toHaveAttribute("aria-pressed", "false");
  await page.goto("/#/cf/radio");
  await page.getByRole("radio", { name: "HTTPS" }).press("ArrowLeft");
  await expect(page.getByRole("radio", { name: "HTTP", exact: true })).toBeChecked();
  await page.goto("/#/cf/slider");
  await page.getByRole("slider").press("ArrowRight");
  await expect(page.getByText("Threshold 66%")).toBeVisible();
  await page.goto("/#/cf/toast");
  await page.getByRole("button", { name: "Dismiss notification" }).press("Enter");
  await page.getByRole("button", { name: "Show notification" }).press("Enter");
  await expect(page.getByText("Settings saved", { exact: true })).toBeVisible();
});

test("navigation examples change the preview without leaving the docs", async ({ page }) => {
  for (const route of ["overview", "detail"]) {
    for (const [slug, name, expected] of [
      ["sidebar", "Deployments", "Last deployed 2 minutes ago"],
      [
        "table-of-contents",
        "Check DNS records",
        "Review the imported addresses before continuing.",
      ],
      ["breadcrumbs", "Domains", "Open example.com"],
      ["resource-list", "Details for example.com", "DNS active · Full SSL"],
    ] as const) {
      const path = `/#/cf/${route === "overview" ? "overview" : slug}`;
      await page.goto(path);
      const preview =
        route === "overview"
          ? page.locator("article").filter({ has: page.locator(`a[href="#/cf/${slug}"]`) })
          : page.locator("#preview");
      await preview.scrollIntoViewIfNeeded();
      await preview
        .getByRole(slug === "resource-list" ? "button" : "link", { name, exact: true })
        .press("Enter");
      await expect(preview).toContainText(expected);
      await expect(page).toHaveURL(path);
    }
  }
});
