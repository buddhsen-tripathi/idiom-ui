"use client";
import { LayerCard } from "../../../registry/cf/layer-card";

export default function Example() {
  return (
    <LayerCard heading="Edge cache" action="Active">
      Serving 82% of requests
    </LayerCard>
  );
}
