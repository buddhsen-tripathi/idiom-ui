import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { ProjectPanel } from "../registry/id/project-panel";
import { ReportStack } from "../registry/id/report-stack";
import { SignatureCard } from "../registry/id/signature-card";

const agreement = { label: "Agreement", signer: "Alex", signed: false };
const reports = [{ id: "billing", label: "Billing", summary: "$25", content: "One invoice" }];

test("signing waits for confirmation, prevents repeat requests and lets the signer retry", async () => {
  const user = userEvent.setup();
  let rejectSign: (error: Error) => void = () => {};
  const request = new Promise<void>((_, reject) => {
    rejectSign = reject;
  });
  const onSign = vi.fn().mockReturnValueOnce(request).mockResolvedValue(undefined);
  const { rerender } = render(<SignatureCard {...agreement} onSign={onSign} />);
  const action = screen.getByRole("button", { name: "Sign" });
  await user.dblClick(action);
  expect(onSign).toHaveBeenCalledTimes(1);
  expect(action.getAttribute("aria-busy")).toBe("true");
  expect(screen.getByRole("status").textContent).toContain("0 of 1");
  rejectSign(new Error());
  await screen.findByRole("alert");
  await user.click(screen.getByRole("button", { name: "Retry" }));
  expect(onSign).toHaveBeenCalledTimes(2);
  expect(screen.queryByRole("alert")).toBeNull();
  rerender(<SignatureCard {...agreement} signed onSign={onSign} />);
  await user.click(action);
  expect(screen.getByRole("status").textContent).toContain("1 of 1");
  expect(onSign).toHaveBeenCalledTimes(2);
});

test("controlled reports request changes and respect a collapsed value", async () => {
  const user = userEvent.setup();
  const change = vi.fn();
  const { rerender } = render(
    <ReportStack reports={reports} value={null} onValueChange={change} />,
  );
  const header = screen.getByRole("button");
  await user.click(header);
  expect(change).toHaveBeenCalledWith("billing");
  expect(header.getAttribute("aria-expanded")).toBe("false");
  rerender(<ReportStack reports={reports} value="billing" onValueChange={change} />);
  await user.click(header);
  expect(change).toHaveBeenLastCalledWith(null);
});

test("docking preserves the workspace and exposes the current mode to panel content", async () => {
  const user = userEvent.setup();
  const change = vi.fn();
  render(
    <ProjectPanel
      label="Project"
      defaultDocked
      onDockChange={change}
      panel={({ docked, close }) => (
        <button type="button" onClick={close}>
          {docked ? "Pinned" : "Overlay"}
        </button>
      )}
    >
      <input aria-label="Note" />
    </ProjectPanel>,
  );
  await user.type(screen.getByRole("textbox"), "draft");
  await user.click(screen.getByRole("button", { name: "Float" }));
  expect(change).toHaveBeenCalledWith(false);
  await user.click(screen.getByRole("button", { name: "Overlay" }));
  expect(document.activeElement).toBe(screen.getByRole("button", { name: "Resources" }));
  expect(screen.getByRole<HTMLInputElement>("textbox").value).toBe("draft");
});

test("panel controls forward refs and support disabled actions", () => {
  const refs = Array.from({ length: 3 }, () => createRef<HTMLDivElement>());
  render(
    <>
      <SignatureCard {...agreement} onSign={vi.fn()} disabled ref={refs[0]} className="sample" />
      <ReportStack
        disabled
        defaultValue={null}
        reports={reports}
        ref={refs[1]}
        className="sample"
      />
      <ProjectPanel label="Project" panel="Files" disabled ref={refs[2]} className="sample" />
    </>,
  );
  for (const ref of refs) expect(ref.current?.classList.contains("sample")).toBe(true);
  for (const button of screen.getAllByRole<HTMLButtonElement>("button"))
    expect(button.disabled).toBe(true);
});
