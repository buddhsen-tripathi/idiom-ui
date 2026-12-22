import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { AgentTaskCard, type AgentTaskCardProps } from "../registry/id/agent-task-card";

const task: AgentTaskCardProps = {
  label: "Sync",
  steps: [
    { id: "read", label: "Read files", agent: { name: "Scout", icon: "S" }, state: "running" },
  ],
  elapsed: "2s",
  progress: 20,
};

test("a controlled card reports requests and reflects live data while folded", async () => {
  const change = vi.fn();
  const user = userEvent.setup();
  const { rerender } = render(
    <AgentTaskCard {...task} expanded={false} onExpandedChange={change} />,
  );
  const button = screen.getByRole("button", { name: "Sync" });
  await user.click(button);
  expect(change).toHaveBeenCalledWith(true);
  expect(button.getAttribute("aria-expanded")).toBe("false");
  const failed: AgentTaskCardProps = {
    ...task,
    steps: task.steps.map((s) => ({ ...s, state: "failed", detail: "File missing" })),
    progress: 45,
  };
  rerender(<AgentTaskCard {...failed} expanded={false} />);
  expect(screen.getByRole("status").textContent).toBe("Read files, failed");
  expect(document.getElementById(button.getAttribute("aria-describedby") ?? "")?.textContent).toBe(
    "45%",
  );
  rerender(<AgentTaskCard {...failed} expanded />);
  expect(screen.getByText("File missing").closest("[inert]")).toBeNull();
});

test("disabled cards retain their initial disclosure and forward refs", async () => {
  const ref = createRef<HTMLDivElement>();
  render(
    <AgentTaskCard
      {...task}
      ref={ref}
      className="test"
      steps={[]}
      defaultExpanded
      disabled
      actions={[{ label: "Start", onSelect: vi.fn() }]}
    />,
  );
  expect(ref.current?.classList.contains("test")).toBe(true);
  expect(screen.getByText("Waiting for steps").closest("[inert]")).toBeNull();
  for (const control of screen.getAllByRole("button"))
    expect(control.hasAttribute("disabled")).toBe(true);
});
