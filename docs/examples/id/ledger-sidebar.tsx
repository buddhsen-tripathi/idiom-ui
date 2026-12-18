"use client";
import { useState } from "react";
import { glyph, Portrait, tile } from "../../../registry/id/internal/nav-art";
import { LedgerSidebar } from "../../../registry/id/ledger-sidebar";

const items = [
  { id: "dashboard", label: "Dashboard", icon: glyph("m3 10 9-7 9 7v10H3Zm6 6h6") },
  {
    id: "analytics",
    label: "Analytics",
    icon: glyph("M3 15a9 9 0 1 1 18 0M12 12V8m3 7a3 3 0 1 1-6 0 3 3 0 1 1 6 0"),
  },
];

function balance(amount: string, trend: string, color: string, curve: string) {
  return (
    <div className="flex items-center justify-between gap-2">
      <div className="tabular-nums">
        <p className="font-semibold">{amount}</p>
        <p className="text-xs font-normal text-(--id-muted)">{trend} this month</p>
      </div>
      <svg className="w-20 min-w-0" viewBox="0 0 94 36" fill="none" aria-hidden="true">
        <path
          d={curve}
          stroke={color}
          strokeWidth="2.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d={`${curve}V36H2Z`} fill={color} opacity=".09" />
      </svg>
    </div>
  );
}

const groups = [
  {
    id: "transactions",
    label: "Transactions",
    items: [
      {
        id: "all",
        label: "All transactions",
        icon: glyph("M18 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm2-1a7 7 0 0 1-9 11"),
        children: [
          {
            id: "income",
            label: "Income",
            badge: 12,
            icon: glyph("M3 8h18v12H3Zm0 5h5q4 7 8 0h5M7 4h10"),
          },
          {
            id: "expenses",
            label: "Expenses",
            badge: 8,
            icon: glyph("M3 9h18v11H3Zm3-1 2-4h8l2 4m-6 9v-5m-3 3 3-3 3 3"),
          },
          {
            id: "pending",
            label: "Pending",
            badge: 5,
            icon: glyph("M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM12 7v5l3 2"),
          },
        ],
      },
      {
        id: "recurring",
        label: "Recurring bills",
        icon: glyph("M4 6h16v15H4ZM8 3v5m8-5v5M4 11h16"),
      },
    ],
  },
  {
    id: "accounts",
    label: "Accounts",
    items: [
      {
        id: "bank",
        label: "Cards & bank",
        icon: tile("#292929", glyph("M3 5h18v14H3ZM3 10h18m-13 5h3")),
        badge: (
          <span className="block size-2 rounded-full bg-[#f34521]">
            <span className="sr-only">New activity</span>
          </span>
        ),
        detail: balance(
          "$4,820.50",
          "+7.4%",
          "#589777",
          "M2 29 11 23 20 26 30 14 39 16 50 8 61 18 74 16 82 7 92 4",
        ),
      },
      {
        id: "savings",
        label: "Savings",
        icon: tile("#315ded", glyph("M6 4h12v17l-6-4-6 4z")),
        detail: balance(
          "$12,400.00",
          "+4.2%",
          "#456ef5",
          "M2 31 12 27 21 27 32 17 44 20 54 16 64 18 74 8 84 12 92 4",
        ),
      },
      {
        id: "investments",
        label: "Investments",
        icon: tile("#f37916", glyph("M4 18 10 12l4 3 6-9M14 6h6v6")),
        detail: balance(
          "$8,704.12",
          "+8.6%",
          "#f37916",
          "M2 23 12 27 24 11 34 17 42 16 54 23 65 12 74 14 84 5 92 7",
        ),
      },
      {
        id: "loans",
        label: "Loans",
        icon: tile("#119b54", glyph("M17 7c-1-3-10-3-10 1 0 5 10 2 10 7 0 5-9 5-10 1M12 3v18")),
        detail: balance(
          "$2,120.00",
          "−6.3%",
          "#15a363",
          "M2 5 12 10 23 8 29 15 41 16 54 11 65 20 73 22 85 29 92 29",
        ),
      },
    ],
  },
  {
    id: "goals",
    label: "Goals",
    items: [
      { id: "goals", label: "Saving goals", icon: glyph("M6 21V3q4-2 8 1t7-1v9q-3 3-7 1t-8-1") },
      {
        id: "budget",
        label: "Budget limits",
        icon: glyph("M5 3h14M5 21h14M7 3v4l10 10v4m0-18v4L7 17v4"),
      },
    ],
  },
];
const profiles = ["Mira Chen", "Evan Reid"] as const;
export default function Example() {
  const [name, setName] = useState<string>(profiles[0]);
  return (
    <div className="mx-auto w-full max-w-[286px]">
      <LedgerSidebar
        className="min-h-[824px]"
        label="folio"
        defaultValue="dashboard"
        mark={
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24">
            {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle) => (
              <path
                key={angle}
                d="M11 1h3l-1.5 7h-2Z"
                fill="currentColor"
                transform={`rotate(${angle} 12 12)`}
              />
            ))}
          </svg>
        }
        items={items}
        groups={groups}
        tools={[
          {
            id: "help",
            label: "Help center",
            icon: glyph("M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM9 9a3 3 0 1 1 4 3q-1 0-1 2m0 3h.01"),
          },
        ]}
        account={{
          name,
          detail: `${name.split(" ")[0]?.toLowerCase()}@example.com`,
          avatar: <Portrait background="#f1c99a" shirt="#445242" longHair={name === "Mira Chen"} />,
          menu: profiles.map((label) => ({ label, onSelect: () => setName(label) })),
        }}
      />
    </div>
  );
}
