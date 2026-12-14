"use client";
import { useState } from "react";
import { EventStream } from "../../../registry/id/badge";

const samples = Array.from({ length: 44 }, (_, i) =>
  Math.abs(Math.cos(i * 0.52) * Math.sin(i * 0.34)),
);
export default function Example() {
  const [paused, setPaused] = useState(false);
  return <EventStream samples={samples} paused={paused} onPausedChange={setPaused} />;
}
