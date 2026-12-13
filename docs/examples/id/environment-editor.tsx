"use client";
import { useState } from "react";
import { EnvironmentEditor, type Variable } from "../../../registry/id/environment-editor";

export default function Example() {
  const [environment, setEnvironment] = useState("Production");
  const [environments, setEnvironments] = useState<Record<string, Variable[]>>({
    Production: [
      { name: "API_HOST", value: "api.example.com" },
      { name: "REGION", value: "eu-west" },
    ],
    Preview: [{ name: "API_HOST", value: "preview.example.com" }],
    Development: [],
  });
  return (
    <EnvironmentEditor
      key={environment}
      environment={environment}
      environments={Object.keys(environments)}
      onEnvironmentChange={setEnvironment}
      variables={environments[environment] ?? []}
      onSave={(rows) => setEnvironments((current) => ({ ...current, [environment]: rows }))}
    />
  );
}
