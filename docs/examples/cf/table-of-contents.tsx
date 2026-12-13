"use client";
import { useState } from "react";
import { TableOfContents } from "../../../registry/cf/table-of-contents";

const sections = [
  {
    label: "Add a domain",
    href: "#add-a-domain",
    detail: "Enter the root domain without a protocol.",
  },
  {
    label: "Check DNS records",
    href: "#check-dns-records",
    detail: "Review the imported addresses before continuing.",
  },
  {
    label: "Verify ownership",
    href: "#verify-ownership",
    detail: "Publish the verification TXT record.",
  },
] as const;

export default function Example() {
  const [active, setActive] = useState<(typeof sections)[number]>(sections[0]);
  return (
    <div className="grid max-w-xs gap-3">
      <TableOfContents
        heading="In this guide"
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
