"use client";
import { useState } from "react";
import { type Layout, LayoutSelector } from "../../../registry/id/radio";
export default function Example() {
  const [layout, setLayout] = useState<Layout>("Board");
  return <LayoutSelector value={layout} onValueChange={setLayout} />;
}
