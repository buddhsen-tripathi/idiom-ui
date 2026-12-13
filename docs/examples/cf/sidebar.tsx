"use client";
import { useState } from "react";
import { Sidebar } from "../../../registry/cf/sidebar";

const sections = [
  { label: "Overview", href: "#overview", detail: "3 active projects" },
  { label: "Deployments", href: "#deployments", detail: "Last deployed 2 minutes ago" },
  { label: "Settings", href: "#settings", detail: "Automatic builds enabled" },
] as const;

export default function Example() {
  const [active, setActive] = useState<(typeof sections)[number]>(sections[0]);
  return (
    <div className="grid max-w-xs gap-3">
      <Sidebar
        heading="Developer tools"
        links={[...sections]}
        current={active.href}
        onClick={(event) => {
          const link = (event.target as Element).closest("a");
          if (!link) return;
          event.preventDefault();
          const next = sections.find((section) => section.href === link.hash);
          if (next) setActive(next);
        }}
      />
      <p aria-live="polite" className="text-sm text-(--cf-muted)">
        {active.detail}
      </p>
    </div>
  );
}
