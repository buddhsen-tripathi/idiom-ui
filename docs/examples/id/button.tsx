"use client";
import { useEffect, useState } from "react";
import { Button } from "../../../registry/id/button";
export default function Example() {
  const [progress, setProgress] = useState(0);
  const running = progress > 0 && progress < 100;
  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => setProgress((p) => Math.min(100, p + 5)), 100);
    return () => clearInterval(timer);
  }, [running]);
  return (
    <div className="flex items-center justify-center gap-2">
      <Button
        className="w-36 tabular-nums"
        aria-busy={running}
        aria-disabled={running}
        progress={running ? progress : undefined}
        onClick={() => {
          if (!running) setProgress(progress === 100 ? 0 : 5);
        }}
      >
        {running
          ? `Publishing · ${progress}%`
          : progress === 100
            ? "✓ Published"
            : "Publish release"}
      </Button>
      <Button variant="secondary" disabled={!progress} onClick={() => setProgress(0)}>
        {running ? "Cancel" : "Undo"}
      </Button>
    </div>
  );
}
