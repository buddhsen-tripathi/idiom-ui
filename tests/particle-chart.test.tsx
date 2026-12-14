import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { ParticleChart } from "../registry/id/particle-chart";

const points = [
  { label: "Mon", value: 90 },
  { label: "Tue", value: 40, event: "Release" },
  { label: "Wed", value: 20 },
];
const props = { label: "Latency", unit: "ms", points, focusFrom: 1 };

test("changing ranges recalculates readings and preserves a visible pinned event", async () => {
  const user = userEvent.setup();
  const onSelectPoint = vi.fn();
  const onRangeChange = vi.fn();
  render(<ParticleChart {...props} onSelectPoint={onSelectPoint} onRangeChange={onRangeChange} />);
  const select = screen.getByRole("button", { name: "Tue, Release" });
  const slider = screen.getByRole("slider", { name: "Latency" });
  expect(screen.getByText("50 ms")).toBeTruthy();
  await user.click(select);
  expect(onSelectPoint).toHaveBeenCalledWith(points[1]);
  const focus = screen.getByRole("button", { name: "Since event" });
  await user.click(focus);
  await user.click(focus);
  expect(onRangeChange).toHaveBeenCalledExactlyOnceWith(true);
  expect(screen.getByText("30 ms")).toBeTruthy();
  expect(screen.getByText("-50%")).toBeTruthy();
  expect(slider.getAttribute("aria-valuetext")).toBe("Tue, 40 ms, Release");
  expect(select.getAttribute("aria-pressed")).toBe("true");
  fireEvent.change(slider, { target: { value: "1" } });
  expect(onSelectPoint).toHaveBeenLastCalledWith(points[2]);
  expect(select.getAttribute("aria-pressed")).toBe("false");
  await user.click(screen.getByRole("button", { name: "All data" }));
  expect(onRangeChange).toHaveBeenLastCalledWith(false);
  expect(slider.getAttribute("aria-valuetext")).toBe("Wed, 20 ms");
});

test("no range or percentage is offered for a single zero reading or empty data", () => {
  const { rerender, container } = render(<ParticleChart {...props} points={[]} />);
  expect(screen.getByText("No data yet")).toBeTruthy();
  rerender(<ParticleChart {...props} points={[{ label: "Now", value: 0 }]} />);
  expect(screen.queryByRole("button")).toBeNull();
  expect(screen.getByRole<HTMLInputElement>("slider").disabled).toBe(true);
  expect(container.textContent).not.toMatch(/NaN|Infinity|%/);
});
test("disabled charts forward refs and prevent selection", async () => {
  const ref = createRef<HTMLDivElement>();
  const onSelectPoint = vi.fn();
  const user = userEvent.setup();
  render(
    <ParticleChart
      {...props}
      ref={ref}
      className="custom"
      onSelectPoint={onSelectPoint}
      disabled
    />,
  );
  expect(ref.current?.classList.contains("custom")).toBe(true);
  for (const button of screen.getAllByRole<HTMLButtonElement>("button")) {
    expect(button.disabled).toBe(true);
    await user.click(button);
  }
  expect(screen.getByRole<HTMLInputElement>("slider").disabled).toBe(true);
  expect(onSelectPoint).not.toHaveBeenCalled();
});
