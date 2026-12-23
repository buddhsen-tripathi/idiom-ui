import { expect, test } from "@playwright/test";
import { audit } from "./accessibility";

test("native previews are discoverable and install without browser dependencies", async ({
  page,
  context,
  baseURL,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/id/overview/react-native");
  const group = page.locator("#react-native");
  await expect(group.getByRole("article")).toHaveCount(3);
  for (const slug of ["postcard-deck", "week-agenda", "run-badge"]) {
    const item = await (await page.request.get(`/r/id/${slug}.json`)).json();
    expect(item.dependencies).toEqual([]);
    expect(item.files.map((file: { target: string }) => file.target)).toEqual([
      `@components/idiom/id/${slug}.tsx`,
      "@components/idiom/id/internal/native.ts",
    ]);
    for (const file of item.files) {
      expect(file.content).toContain('from "react-native"');
      expect(file.content).not.toMatch(/\.css|react-native-web|react-dom|document\./);
    }
    await page.goto(`/id/${slug}`);
    await expect(page.getByText(`npx shadcn add ${baseURL}/r/id/${slug}.json`)).toBeVisible();
    await page.getByRole("button", { name: "Copy example" }).click();
    expect(await page.evaluate(() => navigator.clipboard.readText())).toContain(
      `@/components/idiom/id/${slug}`,
    );
  }
  const preview = page.locator("#preview");
  await preview.getByRole("button", { name: "Source", exact: true }).click();
  await expect(preview.getByRole("button", { name: /\.css$/ })).toHaveCount(0);
  await preview.getByRole("button", { name: "internal/native.ts" }).click();
  await expect(preview.locator(".source-path")).toHaveText(
    "components/idiom/id/internal/native.ts",
  );
  await expect(preview.locator("pre")).toContainText("function useReducedMotion");
});

test("a postcard advances, wraps and can change mid-turn", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/id/postcard-deck");
  const panel = page.locator("#preview .canvas");
  await panel.getByRole("button", { name: /Lake Como/ }).press("Enter");
  await expect(panel.getByRole("tab", { selected: true })).toHaveAccessibleName("View Lofoten");
  await panel.getByRole("tab", { name: "View Lake Tekapo" }).click();
  await panel.getByRole("button", { name: /Lake Tekapo/ }).click();
  await expect(panel.getByRole("button", { name: /Lake Como/ })).toBeVisible();
  await expect(panel.getByText("Lake Tekapo", { exact: true })).toHaveCount(0);
  expect(errors).toEqual([]);
});

test("the native agenda keeps saved items and the medal can be reset on a phone", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  const panel = page.locator("#preview .canvas");
  await page.goto("/id/week-agenda");
  await panel.getByRole("tab", { name: /Fr\s*12/ }).press("Enter");
  await panel.getByRole("button", { name: "Save Street photography" }).click();
  await panel.getByRole("tab", { name: /We\s*10/ }).click();
  await expect(panel.getByText("2 saved")).toBeVisible();
  await panel.getByRole("tab", { name: /Fr\s*12/ }).click();
  await expect(panel.getByRole("button", { name: "Remove Street photography" })).toBeVisible();
  await page.getByRole("button", { name: "Switch to dark mode" }).click();
  await audit(page);
  for (const slug of ["postcard-deck", "run-badge"]) {
    await page.goto(`/id/${slug}`);
    await expect(panel.getByRole("button").first()).toBeVisible();
    expect(await panel.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true);
  }
  await panel.getByRole("button", { name: "Finish run" }).click();
  await panel.getByRole("button", { name: /5 KM/ }).press("Enter");
  await expect(panel.getByRole("button", { name: /26:10/ })).toBeVisible();
  await audit(page);
  await panel.getByRole("button", { name: "Reset run" }).click();
  await expect(panel.getByRole("button", { name: /medal locked/ })).toBeDisabled();
});
