import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { ConsoleSidebar } from "../registry/id/console-sidebar";
import { LedgerSidebar } from "../registry/id/ledger-sidebar";

const items = [{ id: "home", label: "Home page", icon: null, badge: 0, href: "/home" }];
const spaces = [{ id: "team", label: "Team", icon: null }];

test("console preserves native links and leaves controlled selection to the caller", async () => {
  const user = userEvent.setup();
  const ref = createRef<HTMLElement>();
  const onValueChange = vi.fn();
  const props = { label: "Console", items, spaces, onValueChange, className: "custom" };
  const { rerender } = render(<ConsoleSidebar ref={ref} {...props} value="home" />);
  expect(ref.current).toBe(screen.getByRole("navigation", { name: "Console" }));
  expect(ref.current?.classList.contains("custom")).toBe(true);
  const link = screen.getByRole("link", { name: "Home page 0" });
  expect(link.getAttribute("href")).toBe("/home");
  await user.click(screen.getByRole("button", { name: "Team" }));
  expect(onValueChange).toHaveBeenCalledWith("team");
  expect(link.getAttribute("aria-current")).toBe("page");
  rerender(<ConsoleSidebar {...props} value="team" />);
  expect(screen.getByRole("button", { name: "Team" }).getAttribute("aria-current")).toBe("true");
  rerender(<ConsoleSidebar {...props} disabled value="team" />);
  expect(screen.queryByRole("link")).toBeNull();
  await user.click(screen.getByRole("button", { name: "Home page 0" }));
  expect(onValueChange).toHaveBeenCalledTimes(1);
});

test("console filters removed destinations out of recent history and omits invalid usage", async () => {
  const user = userEvent.setup();
  const props = { label: "Console", items, usage: { label: "Storage", used: 0, limit: 0 } };
  const { rerender } = render(<ConsoleSidebar {...props} spaces={spaces} />);
  expect(screen.queryByText("Storage")).toBeNull();
  await user.click(screen.getByRole("button", { name: "Team" }));
  await user.click(screen.getByRole("tab", { name: "Recent" }));
  expect(screen.getByRole("button", { name: "Team" }).getAttribute("aria-current")).toBe("true");
  rerender(<ConsoleSidebar {...props} />);
  expect(screen.queryByRole("button", { name: "Team" })).toBeNull();
});

test("ledger preserves nested selection and disclosure state through compact mode", async () => {
  const user = userEvent.setup();
  const groups = [
    {
      id: "accounts",
      label: "Accounts",
      items: [{ id: "bank", label: "Bank", icon: null, children: spaces }],
    },
  ];
  const onValueChange = vi.fn();
  render(
    <LedgerSidebar label="Ledger" items={items} groups={groups} onValueChange={onValueChange} />,
  );
  const button = (name: string) => screen.getByRole("button", { name });
  await user.click(button("Team"));
  await user.click(button("Accounts"));
  expect(screen.queryByRole("button", { name: "Team" })).toBeNull();
  await user.click(button("Collapse navigation"));
  expect(button("Team").getAttribute("aria-current")).toBe("true");
  await user.click(button("Expand navigation"));
  expect(button("Accounts").getAttribute("aria-expanded")).toBe("false");
  expect(onValueChange).toHaveBeenCalledTimes(1);
});

test("ledger forwards navigation props and leaves disabled links and groups inactive", async () => {
  const ref = createRef<HTMLElement>();
  const onValueChange = vi.fn();
  const props = {
    label: "Ledger",
    "aria-label": "Business account",
    className: "custom",
    items,
    groups: [{ id: "accounts", label: "Accounts", items: spaces }],
    value: "home",
    onValueChange,
  };
  const { rerender } = render(<LedgerSidebar {...props} ref={ref} />);
  expect(ref.current).toBe(screen.getByRole("navigation", { name: "Business account" }));
  expect(ref.current?.classList.contains("custom")).toBe(true);
  const user = userEvent.setup();
  await user.click(screen.getByRole("button", { name: "Team" }));
  expect(onValueChange).toHaveBeenCalledWith("team");
  expect(screen.getByRole("link").getAttribute("aria-current")).toBe("page");
  rerender(<LedgerSidebar {...props} value="team" disabled />);
  expect(screen.queryByRole("link")).toBeNull();
  const group = screen.getByRole("button", { name: "Accounts" });
  await user.click(group);
  expect(group.getAttribute("aria-expanded")).toBe("true");
  await user.click(screen.getByRole("button", { name: "Home page 0" }));
  expect(onValueChange).toHaveBeenCalledTimes(1);
});
