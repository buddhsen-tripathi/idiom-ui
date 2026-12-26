import assert from "node:assert/strict";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { createServer } from "vite";
import { socialImages } from "./social.mjs";

// Load the same Vite globs, examples and SVG drawings as the interactive site.
const server = await createServer({
  configFile: false,
  server: { middlewareMode: true, watch: null, ws: false, hmr: false },
  optimizeDeps: { noDiscovery: true },
  oxc: { jsx: { runtime: "automatic" } },
});
const pages = await (async () => {
  try {
    const { documents } = await server.ssrLoadModule("/scripts/documents.tsx");
    return await documents();
  } finally {
    await server.close();
  }
})();
const { origin } = new URL(pages[0].url);
const template = (await readFile("dist/index.html", "utf8"))
  .replace(/<meta data-idiom [^>]*>/, "")
  .replace(/<title data-idiom>.*?<\/title>/, "<!--page-head-->");
assert(template.includes("<!--page-head-->") && template.includes('<div id="root"></div>'));

function html(head, body = "") {
  return template
    .replace("<!--page-head-->", () => head)
    .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);
}

async function emit(path, contents) {
  const file = `dist/${path}`;
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, contents);
}

const routes = [];
const sharedPages = new Set([
  "overview",
  "installation",
  "theming",
  "playground",
  "button",
  "input",
  "badge",
  "card",
  "dialog",
  "table",
  "checkbox",
  "input-area",
  "radio",
  "switch",
  "tabs",
  "dropdown",
]);
const catalog = [];
const seen = new Set();
for (const page of pages) {
  const { slug, title, url, description, symbol, platform, registry } = page;
  assert.match(slug, /^(icons\/)?[a-z-]+$/);
  assert(!seen.has(slug), `Duplicate page ${slug}`);
  seen.add(slug);
  const path = `id/${slug}`;
  const output = html(page.head, page.body);
  await emit(`${path}.html`, output);
  if (slug === "overview") await emit("index.html", output);
  await emit(`${path}.md`, page.markdown);
  for (const anchor of page.anchors) routes.push(`/${path}/${anchor} /${path} 200`);
  if (sharedPages.has(slug) || slug === "date-range-picker") {
    const prefixes =
      slug === "date-range-picker" ? ["cf", "cloudflare"] : ["cf", "cloudflare", "vc", "vercel"];
    for (const prefix of prefixes) {
      routes.push(`/${prefix}/${slug} /${path} 301`);
      for (const anchor of page.anchors)
        routes.push(`/${prefix}/${slug}/${anchor} /${path}/${anchor} 301`);
    }
  }
  catalog.push({ title, description, url, markdown: `${url}.md`, symbol, platform, registry });
}
const redirects = await readFile("public/_redirects", "utf8");
await emit("_redirects", `${routes.join("\n")}\n${redirects}`);
await emit("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`);
await emit(
  "sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(({ url }) => `  <url><loc>${url}</loc></url>`).join("\n")}
</urlset>
`,
);
await emit("catalog.json", JSON.stringify(catalog, null, 2));
const summary = `# Idiom UI

> Animated components for React and React Native apps, plus animated SVG icons for React. Copy TypeScript source or install individual items with the shadcn CLI.

## Guides

${pages
  .filter((page) => !page.symbol)
  .map(({ title, url }) => `- [${title}](${url}.md)`)
  .join("\n")}

## Reference

- [AI agent instructions](${origin}/SKILL.md)
- [Machine-readable catalog with registry URLs](${origin}/catalog.json)
- [Full documentation](${origin}/llms-full.txt)
- [Source and MIT license](https://github.com/buddhsen-tripathi/idiom-ui)
`;
const components = pages.filter(({ symbol, slug }) => symbol && !slug.startsWith("icons/"));
await emit(
  "llms.txt",
  [
    summary,
    ...["React", "React Native"].map(
      (platform) =>
        `## ${platform}\n\n${components
          .filter((item) => item.platform === platform)
          .map(({ symbol, url }) => `- [${symbol}](${url}.md)`)
          .join("\n")}\n`,
    ),
  ].join("\n"),
);
await emit("llms-full.txt", [summary, ...pages.map(({ markdown }) => markdown)].join("\n"));
await socialImages(pages);
console.log(`Generated ${pages.length} HTML pages, Markdown documents and social images.`);
