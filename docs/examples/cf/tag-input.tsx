"use client";
import { TagInput } from "../../../registry/cf/tag-input";

export default function Example() {
  return (
    <TagInput aria-label="Project tags" defaultTags={["web", "staging"]} placeholder="Add tag" />
  );
}
