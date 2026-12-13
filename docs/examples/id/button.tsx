"use client";
import { useState } from "react";
import { Button } from "../../../registry/id/button";

export default function Example() {
  const [published, setPublished] = useState(false);
  return (
    <div className="flex flex-wrap justify-center gap-2">
      <Button variant="secondary" onClick={() => setPublished(false)}>
        {published ? "Undo" : "Cancel"}
      </Button>
      <Button disabled={published} onClick={() => setPublished(true)}>
        {published ? "Published" : "Publish"}
      </Button>
    </div>
  );
}
