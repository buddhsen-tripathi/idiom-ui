import assert from "node:assert/strict";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { Resvg } from "@resvg/resvg-js";
import { createServer } from "vite";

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

function socialImage({ title, drawing }) {
  const lines = [""];
  for (const word of title.split(" ")) {
    const last = lines.length - 1;
    const line = `${lines[last]} ${word}`.trim();
    if (line.length > 17 && lines[last]) lines.push(word);
    else lines[last] = line;
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" font-family="Arial, Liberation Sans, DejaVu Sans, sans-serif">
    <rect width="1200" height="630" fill="#101011"/>
    <g transform="translate(70 56) scale(1.8)" fill="#ff854d"><path d="M6 12 12 8v13l-6 4zm8-4 6-4v20l-6 4zm8 3 5-3v13l-5 3z"/></g>
    <text x="146" y="99" font-size="38" font-weight="bold" fill="white">Idiom UI</text>
    ${lines.map((line, i) => `<text x="76" y="${342 + (i - (lines.length - 1) / 2) * 84}" font-size="72" font-weight="bold" letter-spacing="-2" fill="white">${line.replaceAll("&", "&amp;").replaceAll("<", "&lt;")}</text>`).join("")}
    <text x="80" y="546" font-size="28" fill="#b7b7bb">idiom.buddhsen.com</text>
    <rect x="794" y="151" width="328" height="328" rx="78" fill="#202022" stroke="#38383b" stroke-width="2"/>
    <g transform="translate(862 219)" color="#ff854d">${drawing}</g>
  </svg>`;
  return new Resvg(svg).render().asPng();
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
  await emit(`social/${slug}.png`, socialImage(page));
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
console.log(`Generated ${pages.length} HTML pages, Markdown documents and social images.`);
