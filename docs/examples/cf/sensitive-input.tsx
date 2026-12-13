"use client";
import { SensitiveInput } from "../../../registry/cf/sensitive-input";

export default function Example() {
  return (
    <SensitiveInput aria-label="Private value" defaultValue="example-only" autoComplete="off" />
  );
}
