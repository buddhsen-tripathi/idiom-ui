"use client";
import { Tabs } from "../../../registry/cf/tabs";

export default function Example() {
  return (
    <Tabs
      label="Traffic"
      items={[
        { id: "requests", label: "Requests", content: "24,892 requests" },
        { id: "cache", label: "Cached", content: "18,103 cache hits" },
      ]}
    />
  );
}
