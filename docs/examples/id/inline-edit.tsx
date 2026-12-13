"use client";
import { useState } from "react";
import { InlineEdit } from "../../../registry/id/inline-edit";
export default function Example() {
  const [name, setName] = useState("Studio workspace");
  return (
    <InlineEdit
      label="Workspace name"
      value={name}
      onSave={async (next) => {
        await new Promise((resolve) => setTimeout(resolve, 450));
        if (next.toLowerCase() === "admin") throw new Error("Reserved name");
        setName(next);
      }}
    />
  );
}
