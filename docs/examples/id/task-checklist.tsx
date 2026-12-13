"use client";
import { useState } from "react";
import { TaskChecklist } from "../../../registry/id/task-checklist";

const initial = [
  {
    id: "release",
    label: "Before launch",
    tasks: [
      { id: "tests", label: "Run integration tests", done: true, assignee: "Sana Park" },
      { id: "review", label: "Review changelog", done: false, assignee: "Ben Diaz" },
      { id: "flags", label: "Enable feature flags", done: false, assignee: "Sana Park" },
    ],
  },
  {
    id: "monitor",
    label: "After launch",
    tasks: [
      { id: "metrics", label: "Check latency", done: false, assignee: "Kim Yu" },
      { id: "notify", label: "Notify support", done: false, assignee: "Ben Diaz" },
    ],
  },
];
export default function Example() {
  const [groups, setGroups] = useState(initial);
  return (
    <TaskChecklist
      label="Launch checklist"
      groups={groups}
      onAdd={(groupId, label) => {
        const task = { id: crypto.randomUUID(), label, done: false, assignee: "" };
        setGroups((current) =>
          current.map((group) =>
            group.id === groupId ? { ...group, tasks: [...group.tasks, task] } : group,
          ),
        );
      }}
      onToggle={(id, done) =>
        setGroups((current) =>
          current.map((group) => ({
            ...group,
            tasks: group.tasks.map((task) => (task.id === id ? { ...task, done } : task)),
          })),
        )
      }
    />
  );
}
