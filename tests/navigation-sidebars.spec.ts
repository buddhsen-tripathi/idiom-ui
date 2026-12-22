import { expect, test } from "@playwright/test";
import { audit } from "./accessibility";

test("console search, history and workspace usage share the selected destination", async ({
  page,
}) => {
  await page.goto("/id/console-sidebar");
  const nav = page.locator("#preview .id-console");
  const button = (name: string | RegExp) => nav.getByRole("button", { name });
  const search = button("Search navigation");
  await search.press("Enter");
  const input = nav.getByRole("searchbox");
  await expect(input).toBeFocused();
  await input.fill("missing");
  await expect(nav.getByText("No matches")).toBeVisible();
  await input.press("Escape");
  await expect(search).toBeFocused();
  await search.press("Enter");
  await input.fill("stag");
  await input.press("Enter");
  await expect(button("Staging")).toHaveAttribute("aria-current", "true");
  await nav.getByRole("tab", { name: "Recent" }).click();
  await expect(button("Staging")).toBeVisible();
  await expect(button("Private cloud")).toHaveCount(0);
  await nav.getByRole("tab", { name: "Home" }).click();
  await button(/GPU hours/).click();
  await expect(nav.getByText(/of 256 used/)).toBeVisible();
  await button("Workspace, Ember").press("Enter");
  await page.getByRole("menuitem", { name: "Atelier" }).press("Enter");
  await expect(button("Workspace, Atelier")).toBeFocused();
  await expect(nav.getByText(/of 512 used/)).toBeVisible();
  await button("Notifications, unread").click();
  await page.getByRole("menuitem", { name: "Deployment completed" }).click();
  await expect(button(/Deployments/)).toHaveAttribute("aria-current", "true");
  await expect(button("Notifications, unread")).toHaveCount(0);
  await expect(page).toHaveURL(/\/id\/console-sidebar$/);
  await expect(page.getByRole("menu", { includeHidden: true })).toHaveCount(0);
  await audit(page);
});

test("ledger groups, account previews and compact navigation work on a small screen", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 760 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/id/ledger-sidebar");
  await page.getByRole("button", { name: "Switch to dark mode" }).click();
  const nav = page.locator("#preview .id-ledger");
  const button = (name: string | RegExp) => nav.getByRole("button", { name });
  await button(/^Transactions$/).press("Space");
  await expect(button(/Income/)).toHaveCount(0);
  await page.keyboard.press("Tab");
  await expect(button("Accounts")).toBeFocused();
  await button("Savings").press("Enter");
  await expect(nav.getByText("$12,400.00")).toBeVisible();
  await button("Collapse navigation").press("Enter");
  await expect(nav).toHaveCSS("width", "66px");
  await button(/Income/).press("Enter");
  await expect(button(/Income/)).toHaveAttribute("aria-current", "true");
  await button("Expand navigation").press("Enter");
  await expect(button(/^Transactions$/)).toHaveAttribute("aria-expanded", "false");
  await button(/^Transactions$/).press("Space");
  await expect(button(/Income/)).toHaveAttribute("aria-current", "true");
  await button("Account, Mira Chen").click();
  await page.getByRole("menuitem", { name: "Evan Reid" }).click();
  await expect(button("Account, Evan Reid")).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  await expect(page).toHaveURL(/\/id\/ledger-sidebar$/);
  await audit(page);
});
