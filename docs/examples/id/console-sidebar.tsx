"use client";
import { useState } from "react";
import { ConsoleSidebar } from "../../../registry/id/console-sidebar";
import { glyph, Portrait, tile } from "../../../registry/id/internal/nav-art";

const flask = glyph("M9 3h6m-5 0v6L4 19q-1 2 2 2h12q3 0 2-2L14 9V3M8 14h8", "M8 14h8l4 7H4Z");
const items = [
  {
    id: "models",
    label: "Models",
    badge: 12,
    icon: glyph(
      "M3 12a9 9 0 1 0 9-9C8 3 5 7 5 12s3 9 7 9M3 12q9 6 18 0",
      "M12 3a9 9 0 1 1-9 9Q3 4 12 3",
    ),
  },
  {
    id: "knowledge",
    label: "Knowledge bases",
    badge: 6,
    icon: glyph(
      "M4 6a8 3 0 1 0 16 0A8 3 0 1 0 4 6ZM4 6v12a8 3 0 0 0 16 0V6m-16 6a8 3 0 0 0 16 0",
      "M4 6q8 6 16 0v6q-8 6-16 0Z",
    ),
  },
  {
    id: "deployments",
    label: "Deployments",
    badge: 8,
    icon: glyph("M4 4h16v6H4zM4 14h16v6H4zM7 7h1m-1 10h1", "M4 4h16v6H4zM4 14h16v6H4z"),
  },
  {
    id: "agents",
    label: "Agents",
    icon: glyph("M4 8h16v11H4zM12 8V4m-2 0h4M9 13v1m6-1v1M2 12v3m20-3v3", "M4 8h16v11H4z"),
    badge: (
      <span className="rounded-full bg-linear-to-r from-orange-100 to-indigo-100 px-2 py-0.5 text-[10px] font-bold text-slate-800">
        ✦ AI
      </span>
    ),
  },
  {
    id: "logs",
    label: "Evaluations",
    icon: flask,
  },
  {
    id: "access",
    label: "Security & access",
    icon: glyph(
      "M12 3 3 6q0 11 9 15 9-4 9-15ZM15 11a3 3 0 1 1-6 0 3 3 0 0 1 6 0",
      "M12 3 3 6q0 11 9 15 9-4 9-15Z",
    ),
  },
];
const spaces = [
  {
    id: "production",
    label: "Production",
    icon: tile("#f47426", glyph("M12 3v18M4 7l16 10M4 17 20 7M9 6l3-3 3 3m-6 12 3 3 3-3")),
    badge: <span className="font-mono text-[11px] font-medium text-(--id-success)">/LIVE</span>,
    daily: [2, 3, 1, 5, 4, 2, 1, 0, 2, 6, 4, 3, 5, 2, 2, 1, 3, 4, 6, 8],
  },
  {
    id: "cloud",
    label: "Private cloud",
    icon: tile("#3585f8", glyph("M6 18a4 4 0 1 1 1-8 6 6 0 0 1 11 2 3 3 0 1 1 0 6Z")),
    daily: [8, 7, 2, 6, 3, 7, 10, 8, 9, 6, 10, 6, 4, 6, 8, 11, 9, 13, 7, 9],
  },
  {
    id: "stage",
    label: "Staging",
    icon: tile("#65b83d", flask),
    daily: [4, 5, 7, 8, 10, 4, 2, 6, 9, 3, 5, 8, 7, 3, 4, 6, 2, 3, 7, 9],
  },
  {
    id: "sandbox",
    label: "Sandbox",
    icon: tile("#ab67e2", glyph("m12 3 9 5v9l-9 5-9-5V8ZM3 8l9 5 9-5m-9 5v9")),
    daily: [1, 0, 0, 3, 2, 4, 0, 1, 2, 1, 0, 1, 0, 1, 3, 4, 3, 0, 4, 2],
  },
];
const tools = [
  { id: "docs", label: "Documentation", icon: glyph("M5 3h9l5 5v13H5zM14 3v6h5M9 13h6m-6 4h4") },
  {
    id: "settings",
    label: "Settings",
    icon: glyph(
      "m8 4 4-2 4 2 1 3 4 2v6l-4 2-1 3-4 2-4-2-1-3-4-2V9l4-2ZM16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0",
    ),
  },
];
const profiles = ["Theo Park", "Ira Vale"] as const;
export default function Example() {
  const [workspace, setWorkspace] = useState("Ember");
  const [name, setName] = useState<string>(profiles[0]);
  const [space, setSpace] = useState(spaces[0]);
  const daily = space?.daily.map((amount, i) => ({ day: `Dec ${i + 1}`, amount })) ?? [];
  const [unread, setUnread] = useState(true);
  return (
    <div className="mx-auto w-full max-w-[286px]">
      <ConsoleSidebar
        className="min-h-[824px]"
        label={workspace}
        mark={
          <svg width="25" height="25" viewBox="0 0 25 25" aria-hidden="true">
            <rect width="25" height="25" rx="7" fill="#f43919" />
            {[0, 90, 180, 270].map((angle) => (
              <path
                key={angle}
                fill="white"
                transform={`rotate(${angle} 12.5 12.5)`}
                d="M5 11q1-6 8-6l-2 4q-4-1-6 2"
              />
            ))}
          </svg>
        }
        workspaces={["Ember", "Atelier"].map((label) => ({
          label,
          onSelect: () => setWorkspace(label),
        }))}
        notifications={[
          { label: "Deployment completed", destination: "deployments", unread },
          { label: "Staging is ready", destination: "stage" },
        ]}
        items={items}
        spaces={spaces}
        tools={tools}
        onValueChange={(id) => {
          if (id === "deployments") setUnread(false);
          const target = spaces.find((entry) => entry.id === id);
          if (target) setSpace(target);
        }}
        usage={{
          label: "GPU hours · December",
          used: daily.reduce((total, entry) => total + entry.amount, 0),
          limit: workspace === "Ember" ? 256 : 512,
          daily,
        }}
        account={{
          name,
          detail: name === "Theo Park" ? "Platform admin" : "Developer",
          avatar: <Portrait background="#acc6de" shirt="#254065" longHair={name === "Ira Vale"} />,
          menu: profiles.map((label) => ({ label, onSelect: () => setName(label) })),
        }}
      />
    </div>
  );
}
