import type { ComponentType } from "react";
import type { MotionIconProps } from "../registry/id/internal/motion-icon";
import { descriptions } from "./icon-descriptions";

const keywords: Record<string, string> = {
  Send: "paper plane message",
  Bell: "ring notification alert",
  Bookmark: "save check",
  Download: "file arrow tray",
  Copy: "clipboard duplicate",
  Reply: "arrow back undo",
  Layers: "stack",
  Pulse: "activity chart health",
  Levels: "audio sound waveform",
  Orbit: "planet space",
  Scan: "focus camera",
  Sliders: "filter settings controls",
  Lock: "secure privacy",
  Eye: "show reveal visible",
  Sun: "light theme day",
  Clock: "time history",
  Compass: "direction explore",
  Spark: "magic star",
  Star: "favorite rating",
  Heart: "favorite like",
  People: "members team access shared user",
  Next: "chevron right forward",
  Down: "caret select",
  Grip: "drag handle",
  Collapse: "chevron sidebar",
  Grid: "components overview photos",
  Palette: "theming color paint",
  Terminal: "installation console command",
  Branch: "git deployment timeline",
  Check: "success done",
  Edit: "pencil write",
  Hide: "eye off invisible",
  Replay: "repeat retry refresh",
  Calendar: "month schedule",
  Key: "api secret",
  Filter: "funnel sort",
  Settings: "gear preferences",
  Link: "url chain",
  Home: "house",
  Search: "find magnifier",
  Trash: "delete remove",
  Plus: "add new",
  Close: "cancel dismiss x",
  Moon: "dark night",
  Menu: "hamburger navigation drawer list",
  More: "ellipsis menu dots",
  Library: "photo image",
  Signal: "priority bars",
  Bot: "robot agent ai",
  Medal: "run badge",
  Snowflake: "production",
  Flask: "test experiment evaluations",
  Server: "deployment",
  Database: "storage knowledge",
  Recent: "history time",
  Chart: "graph data",
  Particles: "particle chart",
  Heatmap: "activity heat map",
  Workspace: "sidebar",
  Ledger: "sidebar",
  Console: "sidebar",
  Inbox: "income",
  Outbox: "expenses",
  Dollar: "money currency",
  Asterisk: "flower",
};

const drawings = import.meta.glob<Record<string, ComponentType<MotionIconProps>>>(
  "../registry/id/icons/*.tsx",
  { eager: true },
);

const featured = [
  "send",
  "search",
  "bell",
  "grid",
  "menu",
  "star",
  "copy",
  "eye",
  "layers",
  "sun",
  "settings",
  "heart",
];
const rank = (slug: string) => {
  const index = featured.indexOf(slug);
  return index < 0 ? featured.length : index;
};

export const iconCatalog = Object.entries(drawings)
  .map(([file, exports]) => {
    const slug = file.slice(file.lastIndexOf("/") + 1, -4);
    const label = slug.replaceAll("-", " ").replace(/\b[a-z]/g, (letter) => letter.toUpperCase());
    const name = label.replaceAll(" ", "");
    const Drawing = exports[`${name}Icon`];
    if (!Drawing) throw new Error(`Missing ${name}Icon in ${file}`);
    const description = descriptions[slug];
    if (!description) throw new Error(`Missing icon description for ${slug}`);
    return { name, label, slug, Drawing, description, keywords: keywords[name] ?? "" };
  })
  .sort((a, b) => rank(a.slug) - rank(b.slug) || a.slug.localeCompare(b.slug));

export const iconBySlug = new Map(iconCatalog.map((item) => [item.slug, item]));

export function iconExample(
  { name, label, slug }: Pick<(typeof iconCatalog)[number], "name" | "label" | "slug">,
  example = `<${name}Icon size={24} />`,
) {
  return `import { ${name}Icon } from "@/components/idiom/id/icons/${slug}";

export function ${name}Button() {
  return (
    <button type="button" aria-label="${label}">
      ${example}
    </button>
  );
}`;
}
