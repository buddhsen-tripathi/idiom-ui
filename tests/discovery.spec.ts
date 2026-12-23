import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";
import registry from "../registry.json" with { type: "json" };

const origin = "https://idiom.buddhsen.com";
const read = (path: string) => readFileSync(`dist${path}`, "utf8");

test("public HTML, Markdown, social previews and registry links cover the same catalog", () => {
  const catalog: {
    url: string;
    title: string;
    description: string;
    markdown: string;
    registry?: string;
    symbol?: string;
  }[] = JSON.parse(read("/catalog.json"));
  const expected = registry.items.filter((item) => item.name !== "id-kit");
  const urls = new Set(catalog.map(({ url }) => url));
  expect(catalog).toHaveLength(expected.length + 5);
  expect(urls.size).toBe(catalog.length);
  expect(new Set(catalog.map(({ title }) => title)).size).toBe(catalog.length);
  const sitemap = read("/sitemap.xml");
  expect([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1])).toEqual([...urls]);
  expect(read("/robots.txt")).toContain(`Sitemap: ${origin}/sitemap.xml`);
  expect(read("/llms.txt")).toContain(`${origin}/catalog.json`);
  const full = read("/llms-full.txt");
  const items = new Set<string>();
  for (const { url, markdown, symbol, registry: install } of catalog) {
    const path = new URL(url).pathname;
    expect(url).toBe(origin + path);
    expect(path).toMatch(/^\/id\/(icons\/)?[a-z-]+$/);
    const html = read(`${path}.html`);
    expect(html).toContain(`rel="canonical" href="${url}"`);
    expect(html).toContain(`type="text/markdown" href="${markdown}"`);
    const data = html.match(/<script type="application\/ld\+json"[^>]*>(.*?)<\/script>/)?.[1];
    expect(JSON.parse(data ?? "{}")["@graph"]?.[1]?.url).toBe(url);
    const image = html.match(/property="og:image" content="([^"]+)"/)?.[1];
    const png = readFileSync(`dist${new URL(image ?? "").pathname}`);
    expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([1200, 630]);
    const md = read(new URL(markdown).pathname);
    expect(full.includes(md), url).toBe(true);
    if (!install) continue;
    const item = JSON.parse(read(new URL(install).pathname));
    expect(item.title).toBe(symbol);
    items.add(item.name);
    expect(md).toContain(`npx shadcn add ${install}`);
    expect(html).toContain(`npx shadcn add ${install}`);
    expect(md).toContain(`@/components/idiom${path}`);
  }
  expect(items).toEqual(new Set(expected.map(({ name }) => name)));
});

test("a reader without JavaScript can follow links and get code, props and install instructions", async ({
  browser,
  baseURL,
}) => {
  const page = await browser.newPage({ javaScriptEnabled: false, baseURL });
  await page.goto("/");
  await page.getByRole("link", { name: "ActivityHeatmap" }).click();
  await expect(page).toHaveTitle("Activity Heatmap for React · Idiom UI");
  await expect(page.getByRole("table")).toContainText("defaultTerrain");
  await expect(page.locator("pre").last()).toContainText("import { ActivityHeatmap }");
  await page.getByRole("link", { name: "Icons", exact: true }).click();
  await page.getByRole("link", { name: "BellIcon", exact: true }).click();
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Bell");
  await expect(page.locator("article svg")).toBeVisible();
  await expect(page.locator("article")).toContainText("notifications");
  await page.close();
});

test("section URLs keep the parent canonical and retired collections redirect to Idiom", async ({
  request,
}) => {
  const response = await request.get("/id/icons/bell/usage");
  expect(await response.text()).toContain(`rel="canonical" href="${origin}/id/icons/bell"`);
  for (const [path, target] of [
    ["/cf/button", "/id/button"],
    ["/vc/table/usage", "/id/table/usage"],
    ["/vercel/status-filter", "/id/overview"],
    ["/cloudflare/installation", "/id/installation"],
  ] as const) {
    const response = await request.get(path, { maxRedirects: 0 });
    expect(response.status()).toBe(301);
    expect(response.headers().location).toBe(target);
  }
  for (const path of ["/r/cf/button.json", "/r/vc/button.json", "/r/kit.json"]) {
    expect((await request.get(path)).status()).toBe(404);
  }
  expect((await request.get("/id/does-not-exist")).status()).toBe(404);
});

test("navigation updates the canonical URL, description and structured data without duplicate tags", async ({
  page,
}) => {
  await page.goto("/id/icons");
  await page.locator('.icon-grid a[href="/id/icons/bell"]').press("Enter");
  await expect(page).toHaveTitle("Animated Bell icon for React · Idiom UI");
  await expect(page.locator("link[rel=canonical]")).toHaveAttribute(
    "href",
    `${origin}/id/icons/bell`,
  );
  await expect(page.locator("meta[name=description]")).toHaveAttribute("content", /notifications/);
  const json = await page.locator('script[type="application/ld+json"]').textContent();
  expect(JSON.parse(json ?? "{}")["@graph"][1].mainEntity.name).toBe("BellIcon");
  await page.goBack();
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
    "content",
    `${origin}/id/icons`,
  );
  await expect(page.locator('link[type="text/markdown"]')).toHaveAttribute(
    "href",
    `${origin}/id/icons.md`,
  );
});
