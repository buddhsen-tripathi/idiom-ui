const paths = {
  "console-sidebar": "M3 4h18v16H3zM10 4v16M6 8h1m-1 4h1m-1 4h1M13 9l2 2-2 2m3 1h2",
  "ledger-sidebar": "M3 4h18v16H3zM9 4v16m3-6 2-3 2 1 2-4",
  "workspace-sidebar": "M3 4h18v16H3zM9 4v16M6 8h.1M6 12h.1M12 8h6m-6 4h4",
  "signature-card": "M3 20h18M4 16q6-14 8-11t-4 11q6-6 6-3t6-2",
  "project-panel": "M3 4h18v16H3zM14 4v16m2-12h3m-3 4h3",
  "report-stack": "M3 3h18v12H3zM5 18h14M7 21h10M7 12V9m5 3V6m5 6V8",
  "postcard-deck": "m5 7 13-3 3 14-13 3ZM2 6l2 15M9 16l3-5 3 2 2-2 3 3",
  "week-agenda": "M3 5h18v16H3zM7 3v4m10-4v4M3 10h18M7 14h2m3 0h2m3 0h.1M7 17h2m3 0h2",
  "run-badge": "M18 15a6 6 0 1 1-12 0 6 6 0 0 1 12 0ZM8 10 4 3h6l3 6m1-6h6l-4 7M10 16l2-3 2 3",
  "agent-task-card": "M3 4h18v16H3ZM7 9h.1M7 15h.1M11 9h6m-6 6h4",
  "parallel-run":
    "M5 4v12q0 3 3 3h6M5 5h9M5 12h9M19 5a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm0 7a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm0 7a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z",
  "particle-chart": "M3 17h.1M5 13h.1M7 16h.1M8 10h.1M10 13h.1M12 9l4 5 5-9M13 16h.1M16 19h.1",
  "activity-heatmap": "M4 4h16v16H4ZM4 10h16M4 15h16M10 4v16M15 4v16",
  "task-checklist": "m3 6 2 2 3-4m-5 9 2 2 3-4M12 6h9m-9 7h9M3 20h18",
  "member-access":
    "M15 20v-2q0-4-6-4t-6 4v2M12 7a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm4-3q5 3 0 6m1 4q4 1 4 5",
  "status-filter": "M3 6h18M6 12h12M9 18h6",
  link: "M10 8l3-3a5 5 0 0 1 7 7l-3 3m-3 1-3 3a5 5 0 0 1-7-7l3-3m1 9 8-8",
  "deployment-timeline":
    "M6 3v12m3 3a3 3 0 1 1-6 0 3 3 0 1 1 6 0Zm12-12a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM18 9q0 9-9 9",
  "api-key-manager": "M21 8a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 12l-9 9m2-2 3 3m0-6 3 3",
  "inline-edit": "m4 16 12-12 4 4-12 12H4Zm10-10 4 4",
  "environment-editor": "M5 4Q2 12 5 20m14-16q3 8 0 16M9 9l6 6m0-6-6 6",
  "filter-builder": "M3 6h18M6 12h12M9 18h6",
  compare: "M3 5h7v14H3zM14 5h7v14h-7z",
  down: "M6 9h12l-6 7Z",
  autocomplete: "M15 10a6 6 0 1 1-12 0 6 6 0 1 1 12 0Zm-1 4 6 6m-2-16h4m-2-2v4",
  "button-group": "M2 7h20v10H2zM9 7v10m6-10v10",
  combobox: "M2 6h20v12H2zM6 12h4m4-1 2 2 2-2",
  "date-range-picker": "M3 5h18v16H3zM7 3v4m10-4v4M3 10h18M6 15h12m-3-3 3 3-3 3",
  "date-picker": "M3 5h18v16H3zM7 3v4m10-4v4M3 10h18M7 14h2v2H7z",
  field: "M3 4h9M3 8h18v9H3zM3 21h13",
  "input-area": "M2 4h20v16H2zM6 8h10M6 12h6m4 5 3-3",
  "input-group": "M2 6h20v12H2zM9 6v12M5 12h1m7 0h5",
  select: "M3 5h18v14H3zM8 10l4 4 4-4",
  "sensitive-input": "M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3m-4 4v3",
  "tag-input": "M3 6h18v12H3zM7 10l4 4m0-4-4 4m10-5v6",
  breadcrumbs: "M2 8h5v8H2zm8 1 3 3-3 3m7-7h5v8h-5z",
  "command-palette": "M9 9H6a3 3 0 1 1 3-3v12a3 3 0 1 1-3-3h12a3 3 0 1 1-3 3V6a3 3 0 1 1 3 3Z",
  dropdown: "M3 3h18v6H3zm1 11h16M4 19h10",
  sidebar: "M3 4h18v16H3zM10 4v16M6 8h1m-1 4h1",
  "table-of-contents": "M3 5h18M7 10h12M7 15h12M3 20h18M3 9v7",
  toolbar: "M2 6h20v12H2zm5 4v4m5-4v4m5-4v4",
  banner: "M2 6h20v12H2zM6 10v2m0 2v.1M10 12h8",
  "layer-dialog": "M3 6h13v14H3zM8 6V3h13v13h-5",
  loader: "M12 3a9 9 0 1 1-9 9m1-4 1-1m3-3 1-.5",
  meter: "M3 18a10 10 0 1 1 18 0ZM12 17l4-7m-9 3 1 1m4-6v1",
  popover: "M3 4h18v12h-6l-3 4-3-4H3zM8 9h8",
  "skeleton-line": "M3 5h18v4H3zm0 9h12v4H3z",
  toast: "M3 4h18v16H3zM7 10l2 2 3-4M7 16h10",
  tooltip: "M3 4h18v11h-6l-3 4-3-4H3zm9 4v.1m0 2v2",
  "clipboard-text": "M5 5h14v16H5zM9 3h6v4H9zm0 8h6m-6 4h4",
  "code-highlighted": "M3 4h18v16H3zM9 9l-3 3 3 3m6-6 3 3-3 3",
  collapsible: "M3 5h18M7 10l5 5 5-5M3 20h18",
  empty: "M7 5h10l5 9v6H2v-6ZM2 14h6l2 2h4l2-2h6",
  "inline-copy-text": "M2 9h6m-6 6h4m5-6h10v10H11zm-2 4V5h9",
  "layer-card": "M3 7h15v13H3zM7 7V4h14v13h-3M3 12h15",
  "timeseries-chart": "M3 3v18h18M6 14l4-6 5 5 6-9",
  "sankey-chart": "M2 3h3v18H2zm17 0h3v7h-3zm0 11h3v7h-3zM5 9c8 0 6-3 14-3M5 15c8 0 6 3 14 3",
  "resource-list": "M3 4h5v5H3zm0 11h5v5H3zM12 7h9m-9 10h9",
  "delete-resource": "M3 6h18M6 6l1 15h10l1-15M9 6V3h6v3m-5 4v7m4-7v7",

  clipboard: "M9 5H6a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-3M9 3h6v4H9z",
  outline: "M3 5h18M3 10h12M3 15h18M3 20h12",
  next: "m9 6 6 6-6 6",
  book: "M12 6C8 3 5 4 2 4v15c4-1 7-1 10 1 3-2 6-2 10-1V4c-3 0-6-1-10 2Zm0 0v14",
  eye: "M2 12q10-16 20 0-10 16-20 0Zm13 0a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",

  overview: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  installation:
    "M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1ZM7 9l3 3-3 3m6 0h4",
  playground: "M3 6h5m4 0h9M3 12h12m4 0h2M3 18h2m4 0h12M8 4h4v4H8zM15 10h4v4h-4zM5 16h4v4H5z",
  theming:
    "M12 3a9 9 0 1 0 0 18c3 0 2-2.7 2-3.5 0-1.6 1.2-2.5 3-2.5h1a3 3 0 0 0 3-3 9 9 0 0 0-9-9ZM7 12h.5M9 8h.5m4-1h.5m2.5 3h.5",
  button: "M10 16H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4m-8 0 3 9 1.5-3.5L21 16z",
  badge: "M8 6h8a6 6 0 0 1 0 12H8A6 6 0 0 1 8 6Zm-1 6h.5m3 0H17",
  card: "M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2ZM3 9h18M7 13h5",
  input:
    "M8 6H4a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h4M16 6h4a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-4M12 3v18M10 3h4m-4 18h4",
  dialog:
    "M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2ZM15 8l2 2m0-2-2 2M7 15h5",
  table:
    "M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2ZM3 10h18M3 15h18M10 10v10",
  search: "M17 10.5a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0ZM15 15l6 6",
  arrow: "M4 12h16m-6-6 6 6-6 6",
  star: "m12 2.8 2.8 5.8 6.4.9-4.6 4.5 1.1 6.4-5.7-3-5.7 3 1.1-6.4-4.6-4.5 6.4-.9Z",
  external: "M6 18 18 6H7m11 0v11",
  sun: "M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1",
  moon: "M20.5 14.5a9 9 0 1 1-11-11 8.5 8.5 0 0 0 11 11Z",
  chevrons: "m8 9 4-4 4 4m-8 6 4 4 4-4",
  switch: "M8 6h8a6 6 0 1 1 0 12H8A6 6 0 0 1 8 6Zm11 6a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",
  checkbox: "M4 4h16v16H4zM8 12l3 3 5-6",
  radio: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-6 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
  slider: "M3 12h7m6 0h5m-5 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
  tabs: "M3 17h18M3 12V7h7v5m4 0V7h7v5",
  pagination: "m7 7-5 5 5 5m10-10 5 5-5 5M12 8v8",
  chart: "M3 3v18h18M6 16l5-6 4 2 5-8",
  component: "m12 2 9 5v10l-9 5-9-5V7zm-9 5 9 5 9-5m-9 5v10",
  cloud: "M6.5 19a5 5 0 0 1-.9-9.9A7 7 0 0 1 19 11a4 4 0 0 1-.5 8Z",
  menu: "M3 6h18M3 12h18M3 18h18",
  close: "M6 6l12 12M18 6 6 18",
  list: "M4 6h1m4 0h11M4 12h1m4 0h11M4 18h1m4 0h11",
  download: "M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5",
  copy: "M9 9h11v12H9zM5 15H4V3h11v2",
  check: "M4 12l5 5L20 6",
  plus: "M12 5v14M5 12h14",
  globe: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM3 12h18m-9-9c-5 5-5 13 0 18 5-5 5-13 0-18Z",
  code: "m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16",
};
export type IconName = keyof typeof paths;
export function Icon({ name, size = 18 }: { name: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={Object.hasOwn(paths, name) ? paths[name as IconName] : paths.component} />
    </svg>
  );
}
