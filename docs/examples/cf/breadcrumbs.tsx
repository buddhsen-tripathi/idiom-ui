"use client";
import { useState } from "react";
import { Breadcrumbs } from "../../../registry/cf/breadcrumbs";

const path = ["Account", "Domains", "example.com"];
export default function Example() {
  const [depth, setDepth] = useState(path.length - 1);
  return (
    <div className="grid justify-items-start gap-3 text-sm">
      <Breadcrumbs
        items={path.slice(0, depth + 1).map((label, index) => ({
          label,
          href: index === depth ? undefined : `#level-${index}`,
        }))}
        onClick={(event) => {
          const link = (event.target as Element).closest("a");
          if (!link) return;
          event.preventDefault();
          setDepth(Number(link.hash.slice(7)));
        }}
      />
      <div aria-live="polite">
        {depth < path.length - 1 ? (
          <button type="button" className="cf-action" onClick={() => setDepth(depth + 1)}>
            Open {path[depth + 1]} →
          </button>
        ) : (
          <span className="text-(--cf-muted)">12 DNS records</span>
        )}
      </div>
    </div>
  );
}
