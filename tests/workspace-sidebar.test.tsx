import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { WorkspaceSidebar } from "../registry/id/workspace-sidebar";

const sections = [
  { id: "empty", label: "Empty", icon: null, items: [] },
  {
    id: "photos",
    label: "Photos",
    icon: null,
    items: [{ id: "all", label: "All", icon: null, count: 0, href: "/photos" }],
    group: { label: "Albums", items: [{ id: "sea", label: "Sea", icon: null }] },
  },
  { id: "team", label: "Team", icon: null, items: [{ id: "review", label: "Review", icon: null }] },
];

test("sidebar supports route links, controlled selection and changes to available sections", async () => {
  const ref = createRef<HTMLElement>();
  const user = userEvent.setup();
  const onValueChange = vi.fn();
  const props = { label: "Project", sections, onValueChange };
  const { rerender } = render(
    <WorkspaceSidebar ref={ref} {...props} className="custom" value="all" />,
  );
  expect(ref.current).toBe(screen.getByRole("navigation", { name: "Project" }));
  expect(ref.current?.classList.contains("custom")).toBe(true);
  expect(screen.queryByRole("button", { name: "Empty" })).toBeNull();
  const link = screen.getByRole("link", { name: "All 0" });
  expect(link.getAttribute("href")).toBe("/photos");
  await user.click(screen.getByRole("button", { name: "Sea" }));
  expect(onValueChange).toHaveBeenCalledWith("sea");
  expect(link.getAttribute("aria-current")).toBe("page");
  rerender(<WorkspaceSidebar {...props} value="sea" />);
  expect(link.hasAttribute("aria-current")).toBe(false);
  expect(screen.getByRole("button", { name: "Sea" }).getAttribute("aria-current")).toBe("true");
  rerender(<WorkspaceSidebar {...props} sections={sections.slice(2)} value="sea" />);
  expect(screen.getByRole("button", { name: "Review" }).getAttribute("aria-current")).toBe("true");
  rerender(<WorkspaceSidebar {...props} sections={[]} />);
  expect(screen.queryByRole("navigation")).toBeNull();
});

test("disabling a sidebar removes link destinations and locks all controls", async () => {
  const onValueChange = vi.fn();
  render(
    <WorkspaceSidebar label="Project" sections={sections} disabled onValueChange={onValueChange} />,
  );
  expect(screen.queryByRole("link")).toBeNull();
  await userEvent.click(screen.getByText("All"));
  for (const button of screen.getAllByRole<HTMLButtonElement>("button"))
    expect(button.disabled).toBe(true);
  expect(onValueChange).not.toHaveBeenCalled();
});
