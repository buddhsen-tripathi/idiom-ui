"use client";
import { useState } from "react";
import { Button } from "../../../registry/vc/button";

export default function Example() {
  const [deployed, setDeployed] = useState(false);
  return (
    <div className="flex flex-wrap justify-center gap-2">
      <Button variant="secondary" onClick={() => setDeployed(false)}>
        {deployed ? "Undo" : "Cancel"}
      </Button>
      <Button disabled={deployed} onClick={() => setDeployed(true)}>
        {deployed ? "Deployed" : "Deploy"}
      </Button>
    </div>
  );
}
