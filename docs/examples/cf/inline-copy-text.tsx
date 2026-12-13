"use client";
import { InlineCopyText } from "../../../registry/cf/inline-copy-text";

export default function Example() {
  return (
    <p className="text-sm">
      Project ID <InlineCopyText text="9d14-f6a2" />
    </p>
  );
}
