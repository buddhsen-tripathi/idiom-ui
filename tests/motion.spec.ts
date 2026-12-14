import { expect, test } from "@playwright/test";
import { audit } from "./accessibility";

test("workspace glyph and character dial follow typing and deletion", async ({ page }) => {
  const panel = page.locator("#preview .canvas");
  await page.goto("/id/input");
  const field = panel.getByRole("textbox", { name: "Team name" });
  const pixels = panel.locator("[aria-hidden=true] span:not(.scale-0)");
  await expect(pixels.first()).toBeVisible();
  await field.fill("");
  await expect(pixels).toHaveCount(0);
  await field.fill("Horizon");
  await expect(pixels.first()).toBeVisible();
  await page.goto("/id/input-area");
  const note = panel.getByRole("textbox", { name: "Team update" });
  await note.fill("a".repeat(150));
  await expect(panel.getByText("0 remaining")).toBeVisible();
  await expect(panel.locator("circle").last()).toHaveAttribute("stroke-dashoffset", "0");
  await note.clear();
  await expect(panel.getByText("140 remaining")).toBeVisible();
});

test("sorting moves existing rows and rapid reversal settles in the requested order", async ({
  page,
}) => {
  await page.goto("/id/table");
  const table = page.getByRole("table", { name: "Regional latency" });
  const sort = table.getByRole("button", { name: "Latency" });
  const top = table.locator("tbody tr").first();
  await expect(top).toContainText("Frankfurt");
  await sort.press("Enter");
  await expect(top).toContainText("Tokyo");
  await sort.press("Enter");
  await expect(top).toContainText("Frankfurt");
  await expect(sort).toBeFocused();
  await expect(table.locator("[aria-sort]")).toHaveAttribute("aria-sort", "ascending");
  await expect(top).toHaveCSS("translate", "none");
});

test("the reverse side of a card stays out of the accessibility tree until selected", async ({
  page,
}) => {
  await page.goto("/id/card");
  const panel = page.locator("#preview .canvas");
  const front = panel.locator("[data-flipped]");
  await expect(front).toHaveAttribute("data-flipped", "false");
  await expect(panel.getByRole("term")).toHaveCount(0);
  await panel.getByRole("button", { name: "Show breakdown" }).press("Space");
  await expect(panel.getByRole("term")).toHaveCount(3);
  await expect(front).toHaveAttribute("data-flipped", "true");
  await panel.getByRole("button", { name: "Show total" }).press("Enter");
  await expect(panel.getByRole("term")).toHaveCount(0);
});

test("publish progress cancels cleanly, completes and can be undone", async ({ page }) => {
  await page.clock.install();
  await page.goto("/id/button");
  const panel = page.locator("#preview .canvas");
  const publish = panel.getByRole("button", { name: "Publish release" });
  await publish.click();
  await page.clock.runFor(500);
  await expect(panel.getByRole("button", { name: /Publishing/ })).toHaveAttribute(
    "aria-busy",
    "true",
  );
  await panel.getByRole("button", { name: "Cancel" }).click();
  await page.clock.runFor(3000);
  await publish.press("Enter");
  await page.clock.runFor(2100);
  await expect(panel.getByRole("button", { name: /Published/ })).toBeVisible();
  await panel.getByRole("button", { name: "Undo" }).click();
  await expect(publish).toBeVisible();
});

test("the publication dialog confirms the action and restores focus", async ({ page }) => {
  await page.goto("/id/dialog");
  const panel = page.locator("#preview .canvas");
  const action = panel.getByRole("button", { name: "Publish", exact: true });
  await action.press("Enter");
  const dialog = page.getByRole("dialog", { name: "Publish release notes?" });
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(action).toBeFocused();
  await action.click();
  await dialog.getByRole("button", { name: "Publish notes" }).click();
  await expect(panel.getByRole("button", { name: "Unpublish" })).toBeFocused();
  await expect(panel.getByText("Published", { exact: true })).toBeVisible();
});

test("the duration editor stages a rolling period and cancels without changing the value", async ({
  page,
}) => {
  await page.goto("/id/date-range-picker");
  const panel = page.locator("#preview .canvas");
  const range = panel.getByRole("button", { name: "Last 7 days" });
  const days = page.getByRole("spinbutton", { name: "Window length" });
  await range.press("Enter");
  await days.fill("30");
  await expect(days).toHaveValue("30");
  await days.press("Escape");
  await expect(range).toBeFocused();
  await range.click();
  await expect(days).toHaveValue("7");
  await days.press("ArrowUp");
  await page.getByRole("button", { name: "Apply window" }).click();
  await expect(panel.getByRole("button", { name: "Last 8 days" })).toBeVisible();
  await expect(panel.getByText("Previous 8 days")).toBeVisible();
});

test("small controls stay interactive on a narrow screen with motion disabled", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  const panel = page.locator("#preview .canvas");
  for (const slug of ["badge", "radio", "switch", "checkbox", "tabs", "table", "card"]) {
    await page.goto(`/id/${slug}`);
    await panel.locator("input,button").first().waitFor();
    switch (slug) {
      case "badge":
        await panel.getByRole("button", { name: "Pause stream" }).press("Enter");
        await expect(panel.getByRole("status")).toHaveText("Paused");
        break;
      case "radio":
        await panel.getByRole("radio", { name: "Board" }).press("ArrowRight");
        await expect(panel.getByRole("radio", { name: "Grid" })).toBeChecked();
        break;
      case "switch":
        await panel.getByRole("switch").press("Space");
        await expect(panel.getByRole("switch")).toBeChecked();
        break;
      case "checkbox":
        await panel.getByRole("checkbox", { name: "Receipts" }).press("Space");
        await expect(panel.getByRole("status")).toContainText("3 of 3");
        break;
      case "tabs":
        await panel.getByRole("tab", { name: "Month" }).click();
        await expect(panel.getByRole("tabpanel")).toHaveAccessibleName("Month");
        break;
      case "table":
        await panel.getByRole("button", { name: "Latency" }).click();
        break;
      case "card":
        await panel.getByRole("button", { name: "Show breakdown" }).click();
        break;
    }
    expect(
      await panel.evaluate((el) => el.getAnimations({ subtree: true }).map((a) => a.id)),
      slug,
    ).toEqual([]);
    expect(await panel.evaluate((el) => el.scrollWidth - el.clientWidth), slug).toBe(0);
    await audit(page);
  }
});

test("copy example includes the scene, with a selectable fallback on phones", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: {
        async writeText(text: string) {
          if (sessionStorage.getItem("copy")) throw new Error("Denied");
          sessionStorage.setItem("copy", text);
        },
      },
    });
  });
  await page.goto("/id/switch");
  const action = page.getByRole("button", { name: "Copy example" });
  const usage = await page.locator("#usage + .snippet code").textContent();
  expect(usage).toContain("@/components/idiom/id/switch");
  expect(usage).toContain("<DayNightSwitch");
  await action.press("Enter");
  await expect.poll(() => page.evaluate(() => sessionStorage.getItem("copy"))).toBe(usage);
  await action.press("Enter");
  await expect.poll(() => page.evaluate(() => window.getSelection()?.toString())).toBe(usage);
});

test("the day/night landscape is a clickable switch at phone width", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.goto("/id/switch");
  const toggle = page.getByRole("switch", { name: "Night mode" });
  await toggle.click();
  await expect(toggle).toBeChecked();
  await expect(page.locator(".id-twilight")).toHaveCSS("opacity", "1");
  await toggle.press("Space");
  await expect(toggle).not.toBeChecked();
  await expect(page.locator(".id-twilight")).toHaveCSS("opacity", "0");
});

test("calendar previews a cross-month selection and preserves the committed dates on cancel", async ({
  page,
}) => {
  await page.clock.setFixedTime(new Date(2026, 0, 30));
  await page.setViewportSize({ width: 360, height: 780 });
  await page.goto("/id/date-range-picker");
  const panel = page.locator("#preview .canvas");
  await panel.getByRole("button").click();
  const popup = page.getByRole("dialog");
  await popup.getByRole("button", { name: "Calendar", exact: true }).click();
  const start = popup.getByRole("button", { name: "January 31, 2026" });
  await start.click();
  await start.press("PageDown");
  const end = popup.getByRole("button", { name: "February 28, 2026" });
  await expect(end).toBeFocused();
  await end.press("Enter");
  await popup.getByRole("button", { name: "Apply dates" }).click();
  const trigger = panel.getByRole("button", { name: "2026-01-31 – 2026-02-28" });
  await trigger.click();
  await popup.getByRole("button", { name: "February 15, 2026" }).click();
  await expect(popup.getByRole("button", { name: "Apply dates" })).toBeDisabled();
  await popup.getByRole("button", { name: "Cancel" }).click();
  await expect(trigger).toBeFocused();
});

test("the duration menu keeps edits local until Apply and restores focus in both layers", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 780 });
  await page.goto("/id/date-range-picker");
  const panel = page.locator("#preview .canvas");
  const open = panel.getByRole("button", { name: "Last 7 days" });
  await open.press("Enter");
  const dialog = page.getByRole("dialog");
  const unit = dialog.getByRole("button", { name: /Window unit/ });
  await unit.press("ArrowDown");
  const menu = page.getByRole("menu");
  await expect(menu).toBeVisible();
  await expect(menu.getByRole("menuitem", { name: "Days" })).toHaveAttribute(
    "aria-current",
    "true",
  );
  await page.keyboard.press("Escape");
  await expect(unit).toBeFocused();
  await unit.click();
  await menu.getByRole("menuitem", { name: "Hours" }).click();
  await expect(unit).toHaveText("Hours");
  await expect(unit).toBeFocused();
  await dialog.getByText("Cancel").click();
  await expect(open).toBeFocused();
  await open.click();
  await expect(unit).toHaveText("Days");
  await unit.press("Enter");
  await expect(menu.getByRole("menuitem", { name: "Minutes" })).toBeFocused();
  await page.keyboard.press("End");
  await expect(menu.getByRole("menuitem", { name: "Days" })).toBeFocused();
  await page.keyboard.press("Home");
  await expect(menu.getByRole("menuitem", { name: "Minutes" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(unit).toHaveText("Minutes");
  await dialog.getByText("Apply window").click();
  await expect(panel.getByRole("button", { name: "Last 7 minutes" })).toBeFocused();
  await expect(panel.getByText("Previous 7 minutes")).toBeVisible();
});
