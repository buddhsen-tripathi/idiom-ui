"use client";
import { useState } from "react";
import { InlineEdit } from "../../../registry/id/inline-edit";
import { PixelAvatar } from "../../../registry/id/input";
export default function Example() {
  const [name, setName] = useState("Atlas Studio");
  return (
    <InlineEdit
      label="Workspace name"
      value={name}
      preview={(draft) => (
        <div className="id-rail flex items-center gap-3">
          <PixelAvatar name={draft} className="size-12 shrink-0 bg-(--id-surface) p-1.5" />
          <div className="min-w-0 flex-1">
            <p className="id-note">{draft === name ? "Workspace address" : "New address"}</p>
            <span className="id-code">
              studio.app/
              <strong className="text-(--id-link)">
                {draft
                  .toLowerCase()
                  .trim()
                  .replace(/[^a-z0-9]+/g, "-") || "…"}
              </strong>
            </span>
          </div>
        </div>
      )}
      onSave={async (next) => {
        await new Promise((resolve) => setTimeout(resolve, 450));
        if (next.toLowerCase() === "admin") throw new Error("Reserved name");
        setName(next);
      }}
    />
  );
}
