"use client";
import { useState } from "react";
import { ConsoleSidebar } from "../../../registry/id/console-sidebar";
import { BotIcon } from "../../../registry/id/icons/bot";
import { CloudIcon } from "../../../registry/id/icons/cloud";
import { CubeIcon } from "../../../registry/id/icons/cube";
import { DatabaseIcon } from "../../../registry/id/icons/database";
import { DocumentIcon } from "../../../registry/id/icons/document";
import { FlaskIcon } from "../../../registry/id/icons/flask";
import { ModelIcon } from "../../../registry/id/icons/model";
import { ServerIcon } from "../../../registry/id/icons/server";
import { SettingsIcon } from "../../../registry/id/icons/settings";
import { ShieldIcon } from "../../../registry/id/icons/shield";
import { SnowflakeIcon } from "../../../registry/id/icons/snowflake";
import { Portrait, tile } from "../../../registry/id/internal/nav-art";

const flask = <FlaskIcon size={18} />;
const items = [
  {
    id: "models",
    label: "Models",
    badge: 12,
    icon: <ModelIcon size={18} />,
  },
  {
    id: "knowledge",
    label: "Knowledge bases",
    badge: 6,
    icon: <DatabaseIcon size={18} />,
  },
  {
    id: "deployments",
    label: "Deployments",
    badge: 8,
    icon: <ServerIcon size={18} />,
  },
  {
    id: "agents",
    label: "Agents",
    icon: <BotIcon size={18} />,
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
    icon: <ShieldIcon size={18} />,
  },
];
const spaces = [
  {
    id: "production",
    label: "Production",
    icon: tile("#f47426", <SnowflakeIcon size={18} />),
    badge: <span className="font-mono text-[11px] font-medium text-(--id-success)">/LIVE</span>,
    daily: [2, 3, 1, 5, 4, 2, 1, 0, 2, 6, 4, 3, 5, 2, 2, 1, 3, 4, 6, 8],
  },
  {
    id: "cloud",
    label: "Private cloud",
    icon: tile("#3585f8", <CloudIcon size={18} />),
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
    icon: tile("#ab67e2", <CubeIcon size={18} />),
    daily: [1, 0, 0, 3, 2, 4, 0, 1, 2, 1, 0, 1, 0, 1, 3, 4, 3, 0, 4, 2],
  },
];
const tools = [
  { id: "docs", label: "Documentation", icon: <DocumentIcon size={18} /> },
  {
    id: "settings",
    label: "Settings",
    icon: <SettingsIcon size={18} />,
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
