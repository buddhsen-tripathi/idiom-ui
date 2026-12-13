"use client";
import { useState } from "react";
import { type Filter, FilterBuilder } from "../../../registry/id/filter-builder";

const fields = { Status: ["Ready", "Building", "Failed"], Branch: ["main", "preview"] };
const builds: Record<string, string>[] = [
  { Name: "Web", Status: "Ready", Branch: "main" },
  { Name: "Docs", Status: "Building", Branch: "preview" },
  { Name: "API", Status: "Ready", Branch: "preview" },
  { Name: "Worker", Status: "Failed", Branch: "main" },
];
export default function Example() {
  const [filters, setFilters] = useState<Filter[]>([
    { field: "Status", operator: "is", value: "Ready" },
  ]);
  const results = builds.filter((build) =>
    filters.every((rule) => (build[rule.field] === rule.value) === (rule.operator === "is")),
  );
  return (
    <FilterBuilder fields={fields} value={filters} onValueChange={setFilters}>
      <div className="id-rail text-xs" aria-live="polite">
        <div className="id-change" key={JSON.stringify(filters)}>
          {results.length ? results.map((row) => row.Name).join(" · ") : "No matching builds"}
        </div>
      </div>
    </FilterBuilder>
  );
}
