"use client";
import { useState } from "react";
import { type Filter, FilterBuilder } from "../../../registry/id/filter-builder";

const fields = { Status: ["Ready", "Building", "Failed"], Branch: ["main", "preview"] };
const builds: (Record<string, string> & { Name: string })[] = [
  { Name: "Web", Status: "Ready", Branch: "main" },
  { Name: "Docs", Status: "Building", Branch: "preview" },
  { Name: "API", Status: "Ready", Branch: "preview" },
  { Name: "Worker", Status: "Failed", Branch: "main" },
];
export default function Example() {
  const [filters, setFilters] = useState<Filter[]>([
    { field: "Status", operator: "is", value: "Ready" },
  ]);
  const matches = builds.map((build) => ({
    label: build.Name,
    included: filters.every(
      (rule) => (build[rule.field] === rule.value) === (rule.operator === "is"),
    ),
  }));
  return (
    <FilterBuilder fields={fields} matches={matches} value={filters} onValueChange={setFilters} />
  );
}
