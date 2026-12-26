"use client";
import { useState } from "react";
import { type BillItem, BillSplit } from "../../../registry/id/bill-split";

const people = [
  { id: "you", name: "You" },
  { id: "maya", name: "Maya" },
  { id: "theo", name: "Theo" },
  { id: "iris", name: "Iris" },
];
const order: BillItem[] = [
  { id: "burrata", name: "Burrata", price: 1650, shared: ["you", "maya", "theo", "iris"] },
  { id: "margherita", name: "Margherita", price: 1800, shared: ["you", "theo"] },
  { id: "cacio", name: "Cacio e pepe", price: 2150, shared: ["maya"] },
  { id: "branzino", name: "Branzino", price: 3400, shared: ["iris"] },
  { id: "tiramisu", name: "Tiramisu", price: 1100, shared: ["maya", "iris", "theo"] },
];

export default function Example() {
  const [items, setItems] = useState(order);
  const [requested, setRequested] = useState<string[]>([]);
  return (
    <BillSplit
      label="Osteria Lume"
      detail="Friday dinner"
      people={people}
      payer="you"
      items={items}
      onItemsChange={setItems}
      requested={requested}
      onRequestedChange={setRequested}
    />
  );
}
