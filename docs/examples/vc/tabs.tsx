import { Tabs } from "../../../registry/vc/tabs";

export default function Example() {
  return (
    <Tabs
      label="Deployments"
      items={[
        { id: "production", label: "Production", content: "1 active deployment" },
        { id: "preview", label: "Preview", content: "3 preview deployments" },
      ]}
    />
  );
}
