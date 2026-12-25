import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { createRef } from "react";
import { expect, test, vi } from "vitest";
import {
  advance,
  anchor,
  clip,
  gripAt,
  push,
  rest,
  settled,
  strap,
} from "../registry/id/internal/pendulum";
import { MembershipPass } from "../registry/id/membership-pass";

const pass = {
  label: "Northwall",
  holder: "Alex Lee",
  facts: [{ label: "Valid until", value: "June 30" }],
};

test("a failed check-in can be retried and the parent owns the count", async () => {
  const user = userEvent.setup();
  const onCheckIn = vi
    .fn()
    .mockRejectedValueOnce(new Error("offline"))
    .mockResolvedValue(undefined);
  const { container, rerender } = render(
    <MembershipPass {...pass} used={8} onCheckIn={onCheckIn}>
      <button type="button">Renew</button>
    </MembershipPass>,
  );
  await user.click(screen.getByRole("button", { name: "Check in" }));
  expect(screen.getByRole("alert").textContent).toContain("Could not check in");
  await user.click(screen.getByRole("button", { name: "Retry" }));
  expect(screen.queryByRole("alert")).toBeNull();
  expect(screen.getByRole("status").textContent).toContain("2 of 10 visits left");
  rerender(
    <MembershipPass {...pass} used={9} onCheckIn={onCheckIn}>
      <button type="button">Renew</button>
    </MembershipPass>,
  );
  expect(screen.getByRole("status").textContent).toContain("1 of 10 visit left");
  expect(screen.queryByRole("button", { name: "Renew" })).toBeNull();
  await user.click(screen.getByRole("button", { name: "Check in" }));
  rerender(
    <MembershipPass {...pass} used={10} onCheckIn={onCheckIn}>
      <button type="button">Renew</button>
    </MembershipPass>,
  );
  expect(screen.getByRole("status").textContent).toContain("All visits used");
  expect(screen.getByRole("button", { name: "Renew" })).toBeTruthy();
  expect(document.activeElement).toBe(screen.getByRole("button", { name: "Details" }));
  expect(onCheckIn).toHaveBeenCalledTimes(3);
  const { violations } = await axe.run(container, {
    rules: { "color-contrast": { enabled: false } },
  });
  expect(violations).toEqual([]);
});

test("one pending check-in ignores repeated presses", async () => {
  const user = userEvent.setup();
  let finish = () => {};
  const onCheckIn = vi.fn(() => new Promise<void>((resolve) => (finish = resolve)));
  render(<MembershipPass {...pass} used={0} onCheckIn={onCheckIn} />);
  const button = screen.getByRole("button", { name: "Check in" });
  await user.dblClick(button);
  expect(onCheckIn).toHaveBeenCalledTimes(1);
  expect(screen.getByRole("status").textContent).toContain("Checking in…");
  finish();
  await vi.waitFor(() => expect(button.getAttribute("aria-busy")).toBe("false"));
});

test("the pass forwards its ref, clamps counts and stays still when disabled", async () => {
  const user = userEvent.setup();
  const ref = createRef<HTMLDivElement>();
  const onCheckIn = vi.fn();
  const { rerender } = render(
    <MembershipPass
      {...pass}
      ref={ref}
      className="override"
      used={-3}
      total={40}
      onCheckIn={onCheckIn}
      disabled
    />,
  );
  expect(ref.current?.className).toContain("override");
  expect(screen.getByRole("status").textContent).toContain("10 of 10 visits left");
  await user.click(screen.getByText("Alex Lee"));
  await user.click(screen.getByRole("button", { name: "Check in" }));
  expect(screen.getByRole("button", { name: "Details" }).getAttribute("aria-pressed")).toBe(
    "false",
  );
  expect(onCheckIn).not.toHaveBeenCalled();
  rerender(<MembershipPass {...pass} used={12} total={3} onCheckIn={onCheckIn} />);
  expect(screen.getByRole("status").textContent).toContain("All visits used");
});

test("a released pass swings through center and comes to rest", () => {
  const body = rest();
  const grip = gripAt(body, { x: 40, y: 260 });
  advance(body, 1, { grip, target: { x: 140, y: 230 } });
  expect(body.x).toBeGreaterThan(40);
  let crossings = 0;
  let side = 1;
  for (let i = 0; i < 60 * 12 && !settled(body); i++) {
    advance(body, 1 / 60);
    if (Math.sign(body.x) === -side) {
      crossings++;
      side = -side;
    }
  }
  expect(crossings).toBeGreaterThan(2);
  expect(settled(body)).toBe(true);
});

test("the strap holds against a runaway pointer and an off-center push turns the pass", () => {
  const body = rest();
  for (let i = 0; i < 600; i++)
    advance(body, 1 / 60, {
      grip: { x: 100, y: 138 },
      target: { x: i % 2 ? 4000 : -4000, y: i % 3 ? 4000 : -4000 },
    });
  const end = clip(body);
  expect(Math.hypot(end.x - anchor.x, end.y - anchor.y)).toBeLessThan(strap * 2);
  const still = rest();
  push(still, { x: -80, y: 100 }, 0, 100);
  expect(still.spin).toBeLessThan(0);
});
