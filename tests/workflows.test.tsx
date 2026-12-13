import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { ActivityHeatmap } from "../registry/id/activity-heatmap";
import { MemberAccess } from "../registry/id/member-access";
import { ParallelRun } from "../registry/id/parallel-run";
import { TaskChecklist } from "../registry/id/task-checklist";
import { StatusFilter } from "../registry/vc/status-filter";

test("workflow components forward refs and keep actions disabled", () => {
  const refs = Array.from({ length: 4 }, () => createRef<HTMLDivElement>());
  const button = createRef<HTMLButtonElement>();
  const fn = vi.fn();
  render(
    <>
      <ActivityHeatmap
        ref={refs[0]}
        className="sample"
        disabled
        days={[{ date: "2026-04-06", counts: { Builds: 1 } }]}
      />
      <ParallelRun
        ref={refs[1]}
        className="sample"
        label="Run"
        disabled
        tasks={[{ id: "a", label: "Lint", state: "failed", detail: "Failed" }]}
        onRetry={fn}
      />
      <TaskChecklist
        ref={refs[2]}
        className="sample"
        disabled
        label="Launch"
        groups={[{ id: "g", label: "Review", tasks: [{ id: "a", label: "Read", done: false }] }]}
        onToggle={fn}
        onAdd={fn}
      />
      <MemberAccess
        ref={refs[3]}
        className="sample"
        disabled
        members={[{ id: "1", name: "Ada", email: "ada@example.com", role: "Admin" }]}
        roles={["Admin", "Viewer"]}
        onSave={fn}
      />
      <StatusFilter ref={button} className="sample" disabled value={[]} onValueChange={fn} />
    </>,
  );
  for (const ref of [...refs, button]) expect(ref.current?.classList.contains("sample")).toBe(true);
  for (const control of document.querySelectorAll("input,button"))
    expect(control.hasAttribute("disabled")).toBe(true);
});

test("retrying a role update keeps the draft and excludes newly locked members", async () => {
  const user = userEvent.setup();
  const save = vi.fn().mockRejectedValueOnce(new Error()).mockResolvedValue(undefined);
  const team = [
    { id: "a", name: "Ada", email: "ada@example.com", role: "Admin" },
    { id: "b", name: "Bea", email: "bea@example.com", role: "Admin" },
  ];
  const roles = ["Admin", "Viewer"];
  const { rerender } = render(<MemberAccess members={team} roles={roles} onSave={save} />);
  for (const button of screen.getAllByRole("button", { name: /Role for/ })) {
    await user.click(button);
    await user.click(await screen.findByRole("menuitem", { name: "Viewer" }));
  }
  const submit = screen.getByRole("button", { name: "Save" });
  await user.click(submit);
  expect(await screen.findByRole("alert")).toBeTruthy();
  expect(save).toHaveBeenCalledWith([
    { id: "a", role: "Viewer" },
    { id: "b", role: "Viewer" },
  ]);
  rerender(
    <MemberAccess
      members={team.map((m) => ({ ...m, locked: m.id === "a" }))}
      roles={roles}
      onSave={save}
    />,
  );
  await user.click(submit);
  expect(save).toHaveBeenLastCalledWith([{ id: "b", role: "Viewer" }]);
});

test("heatmap keeps the selected date when an earlier day is prepended", async () => {
  const user = userEvent.setup();
  const days = [
    { date: "2026-01-01", counts: { Reviews: 1 } },
    { date: "2026-01-02", counts: { Reviews: 3 } },
  ];
  const onSelectDay = vi.fn();
  const { rerender } = render(<ActivityHeatmap days={days} onSelectDay={onSelectDay} />);
  await user.click(screen.getByRole("button", { name: /Jan 1/ }));
  expect(onSelectDay).toHaveBeenCalledWith(days[0]);
  rerender(<ActivityHeatmap days={[{ date: "2025-12-31", counts: {} }, ...days]} />);
  expect(screen.getByRole("button", { pressed: true }).getAttribute("aria-label")).toMatch(
    /Jan 1 · 1 event$/,
  );
  rerender(<ActivityHeatmap days={[]} />);
  expect(screen.getByText("No activity yet")).toBeTruthy();
});
