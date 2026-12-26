import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { useState } from "react";
import { expect, test } from "vitest";
import { type BillItem, BillSplit, splitBill } from "../registry/id/bill-split";

const people = [
  { id: "you", name: "You" },
  { id: "ana", name: "Ana" },
  { id: "bo", name: "Bo" },
];
const order: BillItem[] = [
  { id: "soup", name: "Soup", price: 1000, shared: ["you", "ana", "bo"] },
  { id: "fish", name: "Fish", price: 2000, shared: ["ana"] },
];

function Bill(props: { disabled?: boolean }) {
  const [items, setItems] = useState(order);
  const [requested, setRequested] = useState<string[]>([]);
  return (
    <BillSplit
      label="Dinner"
      people={people}
      payer="you"
      items={items}
      onItemsChange={setItems}
      requested={requested}
      onRequestedChange={setRequested}
      {...props}
    />
  );
}
const stub = (name: string) =>
  screen.getByRole("button", { name: new RegExp(`^${name} .+, request$`) });
const torn = (name: string) => stub(name).getAttribute("aria-pressed") === "true";
const dish = (name: string) => within(screen.getByRole("group", { name: new RegExp(name) }));

test("every cent is assigned and leftover cents rotate between people", () => {
  const ids = people.map(({ id }) => id);
  const items = [100, 100, 100, 1, 0].map((price, i) => ({
    id: `${i}`,
    name: "x",
    price,
    shared: [...ids].reverse(),
  }));
  const { owed, unclaimed } = splitBill(items, people);
  expect(owed).toEqual({ you: 101, ana: 100, bo: 100 });
  expect(unclaimed).toBe(0);
  expect(splitBill([{ id: "a", name: "x", price: 5, shared: ["gone"] }], people).unclaimed).toBe(5);
});

test("a changed dish returns only the stubs whose amount changed", async () => {
  const user = userEvent.setup();
  const { container } = render(<Bill />);
  await user.click(screen.getByRole("button", { name: "Request $26.66" }));
  expect([torn("Ana"), torn("Bo")]).toEqual([true, true]);
  await user.click(dish("Fish").getByRole("button", { name: "You" }));
  expect([torn("Ana"), torn("Bo")]).toEqual([false, true]);
  await user.click(stub("Bo"));
  expect(torn("Bo")).toBe(false);
  expect((await axe.run(container)).violations).toEqual([]);
});

test("an unclaimed dish blocks requests until someone claims it", async () => {
  const user = userEvent.setup();
  render(<Bill />);
  await user.click(dish("Fish").getByRole("button", { name: "Ana" }));
  expect(screen.getByRole("status").textContent).toContain("$20.00");
  expect(stub("Bo")).toHaveProperty("disabled", true);
  await user.click(dish("Fish").getByRole("button", { name: "Bo" }));
  expect(stub("Bo")).toHaveProperty("disabled", false);
  expect(screen.getByRole("status").textContent).toContain("Your share");
});
