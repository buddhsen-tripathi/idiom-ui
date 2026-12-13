"use client";
import { useState } from "react";
import { ApiKeyManager } from "../../../registry/id/api-key-manager";
export default function Example() {
  const [key, setKey] = useState<string | null>("demo_47f31a6b");
  return (
    <ApiKeyManager
      label="Development key"
      apiKey={key}
      onRevoke={() => setKey(null)}
      onRotate={() => setKey(`demo_${crypto.randomUUID().slice(0, 8)}`)}
    />
  );
}
