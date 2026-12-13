"use client";
import { Banner } from "../../../registry/cf/banner";

export default function Example() {
  return (
    <Banner tone="warning" heading="DNS updates pending">
      Changes may take a few minutes.
    </Banner>
  );
}
