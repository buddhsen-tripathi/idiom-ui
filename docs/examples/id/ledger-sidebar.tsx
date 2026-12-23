"use client";
import { useState } from "react";
import { CalendarIcon } from "../../../registry/id/icons/calendar";
import { ClockIcon } from "../../../registry/id/icons/clock";
import { CoinsIcon } from "../../../registry/id/icons/coins";
import { CreditCardIcon } from "../../../registry/id/icons/credit-card";
import { DashboardIcon } from "../../../registry/id/icons/dashboard";
import { DollarIcon } from "../../../registry/id/icons/dollar";
import { FlagIcon } from "../../../registry/id/icons/flag";
import { GaugeIcon } from "../../../registry/id/icons/gauge";
import { HelpIcon } from "../../../registry/id/icons/help";
import { HourglassIcon } from "../../../registry/id/icons/hourglass";
import { InboxIcon } from "../../../registry/id/icons/inbox";
import { OutboxIcon } from "../../../registry/id/icons/outbox";
import { ReceiptIcon } from "../../../registry/id/icons/receipt";
import { TrendIcon } from "../../../registry/id/icons/trend";
import { Portrait, tile } from "../../../registry/id/internal/nav-art";
import { LedgerSidebar } from "../../../registry/id/ledger-sidebar";

const items = [
  { id: "dashboard", label: "Dashboard", icon: <DashboardIcon size={18} /> },
  {
    id: "analytics",
    label: "Analytics",
    icon: <GaugeIcon size={18} />,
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
        icon: <CoinsIcon size={18} />,
        children: [
          {
            id: "income",
            label: "Income",
            badge: 12,
            icon: <InboxIcon size={18} />,
          },
          {
            id: "expenses",
            label: "Expenses",
            badge: 8,
            icon: <OutboxIcon size={18} />,
          },
          {
            id: "pending",
            label: "Pending",
            badge: 5,
            icon: <ClockIcon size={18} />,
          },
        ],
      },
      {
        id: "recurring",
        label: "Recurring bills",
        icon: <CalendarIcon size={18} />,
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
        icon: tile("#292929", <CreditCardIcon size={18} />),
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
        icon: tile("#315ded", <ReceiptIcon size={18} />),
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
        icon: tile("#f37916", <TrendIcon size={18} />),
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
        icon: tile("#119b54", <DollarIcon size={18} />),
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
      { id: "goals", label: "Saving goals", icon: <FlagIcon size={18} /> },
      {
        id: "budget",
        label: "Budget limits",
        icon: <HourglassIcon size={18} />,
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
            icon: <HelpIcon size={18} />,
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
