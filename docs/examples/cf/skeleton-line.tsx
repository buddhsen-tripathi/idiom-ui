"use client";
import { SkeletonLine } from "../../../registry/cf/skeleton-line";

export default function Example() {
  return (
    <div className="grid gap-3">
      <SkeletonLine className="w-2/3" />
      <SkeletonLine />
      <SkeletonLine className="w-5/6" />
    </div>
  );
}
