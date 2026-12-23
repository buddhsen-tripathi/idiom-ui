import { iconBySlug } from "./icon-catalog";

const aliases = new Map([
  ["console-sidebar", "console"],
  ["ledger-sidebar", "ledger"],
  ["workspace-sidebar", "workspace"],
  ["signature-card", "signature"],
  ["project-panel", "panel-right"],
  ["report-stack", "reports"],
  ["postcard-deck", "postcards"],
  ["week-agenda", "agenda"],
  ["run-badge", "medal"],
  ["agent-task-card", "tasks"],
  ["parallel-run", "parallel"],
  ["particle-chart", "particles"],
  ["activity-heatmap", "heatmap"],
  ["task-checklist", "checklist"],
  ["member-access", "people"],
  ["status-filter", "filter"],
  ["deployment-timeline", "branch"],
  ["api-key-manager", "key"],
  ["inline-edit", "edit"],
  ["environment-editor", "variable"],
  ["filter-builder", "filter"],
  ["date-range-picker", "date-range"],
  ["date-picker", "date"],
  ["command-palette", "command"],
  ["table-of-contents", "contents"],
  ["code-highlighted", "code-window"],
  ["skeleton-line", "skeleton"],
  ["inline-copy-text", "duplicate"],
  ["timeseries-chart", "line-chart"],
  ["sankey-chart", "flow"],
  ["resource-list", "resources"],
  ["delete-resource", "trash"],
  ["installation", "terminal"],
  ["theming", "palette"],
  ["overview", "grid"],
  ["component", "cube"],
  ["sensitive-input", "password"],
  ["icons", "layers"],
  ["playground", "sliders"],
  ["installation/ai-skill", "spark"],
]);

export function Icon({ name, size = 18 }: { name: string; size?: number }) {
  const slug = name.startsWith("icons/") ? name.slice(6) : (aliases.get(name) ?? name);
  const icon = iconBySlug.get(slug) ?? iconBySlug.get("cube");
  if (!icon) return null;
  const Drawing = icon.Drawing;
  return <Drawing size={size} />;
}
