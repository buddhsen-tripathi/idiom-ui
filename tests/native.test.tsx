import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef } from "react";
import { Text, type View } from "react-native";
import { expect, test, vi } from "vitest";
import { PostcardDeck } from "../registry/id/postcard-deck";
import { RunBadge } from "../registry/id/run-badge";
import { WeekAgenda } from "../registry/id/week-agenda";

const stops = ["Ridge", "Lake", "Forest"].map((title) => ({
  id: title,
  title,
  caption: "May",
  artwork: <Text>{title}</Text>,
}));

test("postcards wrap, respect disabled state and recover when the selection is removed", async () => {
  const user = userEvent.setup();
  const ref = createRef<View>();
  const select = vi.fn();
  const properties = { cards: stops, onSelectCard: select };
  const { rerender } = render(
    <PostcardDeck {...properties} ref={ref} style={{ padding: 9 }} defaultId="Forest" />,
  );
  expect(ref.current).toBeTruthy();
  await user.click(screen.getByRole("button"));
  expect(select).toHaveBeenCalledWith(stops[0]);
  await user.click(screen.getByRole("tab", { name: "View Lake" }));
  expect(select).toHaveBeenLastCalledWith(stops[1]);
  rerender(<PostcardDeck {...properties} disabled />);
  expect(screen.getByRole("tab", { name: "View Forest" }).getAttribute("aria-disabled")).toBe(
    "true",
  );
  expect(select).toHaveBeenCalledTimes(2);
  rerender(<PostcardDeck cards={stops.slice(2)} />);
  expect(screen.getByRole("tab", { selected: true }).textContent).toBe("Forest");
  rerender(<PostcardDeck cards={[]} />);
  expect(screen.getByText("No postcards")).toBeTruthy();
});
test("controlled days wait for the parent before replacing their schedule", async () => {
  const user = userEvent.setup();
  const change = vi.fn();
  const days = stops.map(({ id, artwork }, i) => ({
    id,
    label: id,
    content: artwork,
    day: id.slice(0, 2),
    date: String(i + 1),
  }));
  const ref = createRef<View>();
  const props = { label: "June", days, onDayChange: change };
  const { rerender } = render(<WeekAgenda {...props} ref={ref} selectedId="Ridge" />);
  expect(ref.current).toBeTruthy();
  await user.click(screen.getByRole("tab", { name: /Fo\s*3/ }));
  expect(change).toHaveBeenCalledWith(days[2]);
  expect(screen.getByRole("tab", { selected: true, name: /Ri\s*1/ })).toBeTruthy();
  rerender(<WeekAgenda {...props} selectedId="Forest" disabled />);
  expect(screen.getByRole("tab", { selected: true, name: /Fo\s*3/ })).toBeTruthy();
  expect(screen.getByRole("tab", { name: /La\s*2/ }).getAttribute("aria-disabled")).toBe("true");
  expect(change).toHaveBeenCalledTimes(1);
});
test("a medal shows its front after reset and cannot flip while locked", async () => {
  const user = userEvent.setup();
  const ref = createRef<View>();
  const flip = vi.fn();
  const props = { title: "Run", distance: "5 KM", time: "30:00", pace: "6:00 / km", onFlip: flip };
  const { rerender } = render(<RunBadge {...props} ref={ref} earned={false} />);
  expect(ref.current).toBeTruthy();
  expect(screen.getByRole("button").getAttribute("aria-disabled")).toBe("true");
  expect(flip).not.toHaveBeenCalled();
  rerender(<RunBadge {...props} earned />);
  await user.click(screen.getByRole("button"));
  expect(flip).toHaveBeenCalledWith(true);
  rerender(<RunBadge {...props} earned={false} />);
  rerender(<RunBadge {...props} earned disabled />);
  expect(screen.getByRole("button", { name: /5 KM/ }).getAttribute("aria-disabled")).toBe("true");
  expect(flip).toHaveBeenCalledTimes(1);
});
