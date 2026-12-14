"use client";
import { useState } from "react";
import { DocumentFolder } from "../../../registry/id/checkbox";

const files = ["Invoices", "Receipts", "Statements"];
export default function Example() {
  const [selected, setSelected] = useState(["Invoices", "Statements"]);
  return <DocumentFolder files={files} value={selected} onValueChange={setSelected} />;
}
