import { Tabs } from "../../../registry/id/tabs";

export default function Example() {
  return (
    <Tabs
      label="Activity"
      items={[
        { id: "production", label: "Runs", content: "1 active run" },
        { id: "preview", label: "Logs", content: "3 log entries" },
      ]}
    />
  );
}
