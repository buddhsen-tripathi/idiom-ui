import assert from "node:assert/strict";
import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import collections from "../collections.json" with { type: "json" };

const manifest = {
  $schema: "https://ui.shadcn.com/schema/registry.json",
  name: "idiom",
  homepage: "https://github.com/buddhsen-tripathi/idiom-ui",
  items: [],
};
const outputs = new Map();
const names = new Set();
const supportingFiles = new Map([
  ["id/date-range-picker.tsx", ["id/checkbox.tsx"]],
  ["id/environment-editor.tsx", ["id/dropdown.tsx"]],
  ["id/member-access.tsx", ["id/dropdown.tsx"]],
  ["id/project-panel.tsx", ["id/input.tsx"]],
  ["id/signature-card.tsx", ["id/button.tsx"]],
  ["id/task-checklist.tsx", ["id/checkbox.tsx"]],
  ["id/filter-builder.tsx", ["id/dropdown.tsx"]],
  ["cf/date-picker.tsx", ["cf/internal/calendar.tsx"]],
  ["cf/date-range-picker.tsx", ["cf/internal/calendar.tsx", "cf/select.tsx"]],
]);

for (const [id, { title, aliases }] of Object.entries(collections)) {
  assert.match(id, /^[a-z]{2}$/, "Use two lowercase letters per collection");
  for (const name of [id, ...aliases]) {
    assert.match(name, /^[a-z]+$/);
    assert(!names.has(name), `Duplicate collection name: ${name}`);
    names.add(name);
  }
  const dir = `registry/${id}`;
  const semantic = await readFile(`${dir}/semantic.css`, "utf8");
  for (const [utility, token] of Object.entries({
    color: "primary",
    radius: "radius",
    spacing: "space",
    font: "font",
    shadow: "shadow",
  })) {
    const name = utility === "color" ? `color-${id}-primary` : `${utility}-${id}`;
    assert(
      semantic.includes(`--${name}: var(--${id}-${token})`),
      `Missing Tailwind alias --${name}`,
    );
  }
  const entries = (await readdir(dir)).filter((file) => file.endsWith(".tsx")).sort();
  assert(title && entries.length, `Empty collection: ${id}`);
  for (const file of entries) {
    const slug = file.slice(0, -4);
    assert.match(slug, /^[a-z]+(?:-[a-z]+)*$/);
    const component = slug
      .split("-")
      .map((part) => part[0].toUpperCase() + part.slice(1))
      .join("");
    const files = [];
    const entry = `${id}/${file}`;
    for (const path of [
      entry,
      ...(supportingFiles.get(entry) ?? []),
      ...(id === "id" ? ["id/internal/icon.tsx"] : []),
      ...(["dialog", "dropdown", "status-filter"].includes(slug) ||
      supportingFiles.get(entry)?.includes("id/dropdown.tsx")
        ? ["lib/scope.tsx"]
        : []),
      `${id}/theme.css`,
      `${id}/semantic.css`,
      "lib/utils.ts",
      "lib/custom.css",
    ]) {
      const content = await readFile(`registry/${path}`, "utf8");
      assert(content.trim(), `Empty file: ${path}`);
      files.push({
        path: `registry/${path}`,
        type: "registry:file",
        target: `@components/idiom/${path}`,
        content,
      });
    }
    const source = files[0].content;
    assert(source.includes(`export const ${component} =`), `Missing export: ${component}`);
    const dependencies = ["clsx", "tailwind-merge"];
    if (files.some(({ content }) => content.includes('"@base-ui/react/')))
      dependencies.push("@base-ui/react");
    const item = {
      name: `${id}-${slug}`,
      type: "registry:component",
      title: component,
      dependencies,
    };
    manifest.items.push({ ...item, files: files.map(({ content: _, ...rest }) => rest) });
    for (const name of [id, ...aliases]) {
      const folder = `public/r/${name}`;
      const data = { $schema: "https://ui.shadcn.com/schema/registry-item.json", ...item, files };
      outputs.set(`${folder}/${slug}.json`, { folder, data });
    }
  }
}
// The optional kit is the union of the public exports. Keep single installs independent.
const kitPaths = new Set([
  "registry/ui.tsx",
  "registry/lib/kit.tsx",
  "registry/project-settings.tsx",
]);
for (const id of Object.keys(collections)) {
  const index = `registry/${id}/index.ts`;
  kitPaths.add(index);
  const source = await readFile(index, "utf8");
  for (const [, slug] of source.matchAll(/export \* from "\.\/([a-z-]+)"/g)) {
    const item = manifest.items.find((entry) => entry.name === `${id}-${slug}`);
    assert(item, `Unknown kit component ${id}/${slug}`);
    for (const file of item.files) kitPaths.add(file.path);
  }
}
const kit = {
  name: "idiom-kit",
  type: "registry:component",
  title: "Switchable UI kit",
  dependencies: ["clsx", "tailwind-merge", "@base-ui/react"],
  files: [...kitPaths].map((path) => ({
    path,
    type: "registry:file",
    target: path.replace("registry/", "@components/idiom/"),
  })),
};
manifest.items.push(kit);
outputs.set("public/r/kit.json", {
  folder: "public/r",
  data: {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    ...kit,
    files: await Promise.all(
      kit.files.map(async (file) => ({
        ...file,
        content: await readFile(file.path, "utf8"),
      })),
    ),
  },
});
const skillPath = "skills/idiom-ui/SKILL.md";
const skill = await readFile(skillPath, "utf8");
const sites = Object.entries(collections).map(([id, { title }]) => ({
  id,
  title,
  slugs: manifest.items
    .filter((item) => item.name.startsWith(`${id}-`))
    .map((item) => item.name.slice(id.length + 1))
    .sort(),
}));
const shared = sites[0].slugs.filter((slug) => sites.every((site) => site.slugs.includes(slug)));
const catalog = [
  `- All collections share ${shared.join(", ")}.`,
  ...sites.map(({ id, title, slugs }) => {
    const other = slugs.filter((slug) => !shared.includes(slug));
    const description = other.length ? `also has ${other.join(", ")}` : "has the shared controls";
    return `- ${title} (\`${id}\`) ${description}.`;
  }),
].join("\n");
const updatedSkill = skill.replace(
  /## Component slugs\n[\s\S]*?(?=## Add a component)/,
  `## Component slugs\n\n${catalog}\n\n`,
);
assert(updatedSkill.includes(catalog), "Missing component list in SKILL.md");
if (process.argv.includes("--write")) {
  await writeFile(skillPath, updatedSkill);
  await writeFile("registry.json", `${JSON.stringify(manifest, null, 2)}\n`);
} else {
  assert.equal(skill, updatedSkill, "SKILL.md is out of date. Run pnpm registry:update");
  const checkedIn = JSON.parse(await readFile("registry.json", "utf8"));
  assert.deepEqual(checkedIn, manifest, "Registry is out of date. Run pnpm registry:update");
}
await writeFile("public/SKILL.md", updatedSkill);
await rm("public/r", { recursive: true, force: true });
for (const [output, { folder, data }] of outputs) {
  await mkdir(folder, { recursive: true });
  await writeFile(output, `${JSON.stringify(data, null, 2)}\n`);
}
console.log(`Built ${manifest.items.length} registry items.`);
