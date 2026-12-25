import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { ApiKeyManager } from "../registry/id/api-key-manager";
import { DateRangePicker } from "../registry/id/date-range-picker";
import { DeploymentTimeline } from "../registry/id/deployment-timeline";
import { EnvironmentEditor } from "../registry/id/environment-editor";
import { FilterBuilder } from "../registry/id/filter-builder";
import { InlineEdit } from "../registry/id/inline-edit";

test("originals forward root refs and classes and respect disabled state", () => {
  const refs = Array.from({ length: 5 }, () => createRef<HTMLDivElement>());
  const button = createRef<HTMLButtonElement>();
  const fn = vi.fn();
  render(
    <>
      <InlineEdit
        ref={refs[0]}
        label="Project"
        value="test"
        onSave={fn}
        className="override"
        disabled
      />
      <FilterBuilder
        ref={refs[1]}
        fields={{ Status: ["Ready"] }}
        value={[]}
        onValueChange={fn}
        className="override"
        disabled
      />
      <ApiKeyManager
        ref={refs[2]}
        label="Key"
        apiKey="sample"
        onRotate={fn}
        onRevoke={fn}
        className="override"
        disabled
      />
      <EnvironmentEditor
        ref={refs[3]}
        variables={[]}
        environment="Test"
        onSave={fn}
        className="override"
        disabled
      />
      <DeploymentTimeline
        ref={refs[4]}
        branch="main"
        stages={[{ name: "Test", status: "Failed", log: "timeout" }]}
        onRetry={fn}
        className="override"
        disabled
      />
      <DateRangePicker ref={button} className="override" disabled />
    </>,
  );
  for (const ref of [...refs, button])
    expect(ref.current?.classList.contains("override")).toBe(true);
  for (const element of screen.getAllByRole("button"))
    expect(element.hasAttribute("disabled")).toBe(true);
});
test("failed environment updates keep the draft and permit a retry", async () => {
  const user = userEvent.setup();
  const save = vi.fn().mockRejectedValueOnce(new Error()).mockResolvedValue(undefined);
  render(<EnvironmentEditor environment="Preview" variables={[]} onSave={save} />);
  await user.click(screen.getByText("Add variable"));
  const name = screen.getByLabelText("Variable name 1");
  await user.type(name, "2REGION");
  const submit = screen.getByText("Save changes");
  await user.click(submit);
  expect(save).not.toHaveBeenCalled();
  await user.clear(name);
  await user.type(name, "REGION");
  await user.type(screen.getByLabelText("Variable value 1"), "west");
  await user.click(submit);
  expect((await screen.findByRole("alert")).textContent).toContain("Try again");
  await user.click(submit);
  expect(save).toHaveBeenLastCalledWith([{ name: "REGION", value: "west" }]);
  expect(screen.queryByRole("alert")).toBeNull();
});
test("failed revocation does not remove the current key or leak it in status", async () => {
  const user = userEvent.setup();
  const revoke = vi.fn().mockRejectedValue(new Error("sample-key"));
  render(<ApiKeyManager label="Key" apiKey="sample-key" onRotate={vi.fn()} onRevoke={revoke} />);
  await user.click(screen.getByText("Revoke"));
  expect(revoke).not.toHaveBeenCalled();
  await user.click(screen.getByText("Confirm revoke"));
  expect(screen.getByRole("status").textContent).toContain("Try again");
  expect(screen.queryByText("sample-key")).toBeNull();
  await user.click(screen.getByLabelText("Reveal key"));
  expect(screen.getByText("sample-key")).toBeDefined();
});

test("a replacement key starts masked and has no pending confirmation", async () => {
  const user = userEvent.setup();
  const actions = { label: "Project", onRotate: vi.fn(), onRevoke: vi.fn() };
  const { rerender } = render(<ApiKeyManager {...actions} apiKey="first" />);
  await user.click(screen.getByRole("button", { name: "Reveal key" }));
  expect(screen.getByText("first")).toBeTruthy();
  rerender(<ApiKeyManager {...actions} apiKey="second" />);
  expect(screen.queryByText("second")).toBeNull();
  await user.click(screen.getByRole("button", { name: "Revoke" }));
  rerender(<ApiKeyManager {...actions} apiKey="third" />);
  expect(screen.queryByText("Confirm revoke")).toBeNull();
  expect(actions.onRevoke).not.toHaveBeenCalled();
});

test("a double click or repeated key on rotate never replaces the key", async () => {
  const user = userEvent.setup();
  const rotate = vi.fn();
  render(<ApiKeyManager label="Key" apiKey="sample-key" onRotate={rotate} onRevoke={vi.fn()} />);
  await user.click(screen.getByText("Rotate key"));
  const confirm = screen.getByText("Confirm rotate");
  fireEvent.click(confirm, { detail: 2 });
  expect(rotate).not.toHaveBeenCalled();
  expect(document.activeElement).toBe(screen.getByText("Cancel"));
  await user.keyboard("{Enter}");
  expect(document.activeElement).toBe(screen.getByText("Rotate key"));
  await user.keyboard("{Enter}{Enter}{Enter}{Enter}");
  expect(rotate).not.toHaveBeenCalled();
  await user.click(screen.getByText("Rotate key"));
  await user.click(screen.getByText("Confirm rotate"));
  expect(rotate).toHaveBeenCalledOnce();
});
