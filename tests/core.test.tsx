import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { createRef } from "react";
import { describe, expect, test, vi } from "vitest";
import { Badge as CfBadge } from "../registry/cf/badge";
import { Button as CfButton } from "../registry/cf/button";
import { Card as CfCard } from "../registry/cf/card";
import { Dialog as CfDialog, DialogClose as CfDialogClose } from "../registry/cf/dialog";
import { Input as CfInput } from "../registry/cf/input";
import { Switch as CfSwitch } from "../registry/cf/switch";
import { Table as CfTable } from "../registry/cf/table";
import { Tabs as CfTabs } from "../registry/cf/tabs";
import * as idiom from "../registry/id/index";
import { ProjectSettings } from "../registry/project-settings";
import { Badge } from "../registry/vc/badge";
import { Button } from "../registry/vc/button";
import { Card } from "../registry/vc/card";
import { Dialog, DialogClose } from "../registry/vc/dialog";
import { Input } from "../registry/vc/input";
import { Switch } from "../registry/vc/switch";
import { Table } from "../registry/vc/table";
import { Tabs } from "../registry/vc/tabs";

// jsdom has no layout or contrast model. Check color in the rendered docs.
async function checkAccessibility(element: HTMLElement) {
  const result = await axe.run(element, { rules: { "color-contrast": { enabled: false } } });
  expect(result.violations).toEqual([]);
}

describe.each([
  {
    id: "cf",
    Badge: CfBadge,
    Button: CfButton,
    Card: CfCard,
    Dialog: CfDialog,
    DialogClose: CfDialogClose,
    Input: CfInput,
    Table: CfTable,
  },
  { id: "id", ...idiom },
  { id: "vc", Badge, Button, Card, Dialog, DialogClose, Input, Table },
])(
  "$id shared component contract",
  ({ id, Badge, Button, Card, Dialog, DialogClose, Input, Table }) => {
    test("Button supports keyboard activation, native disabling and class overrides", async () => {
      const user = userEvent.setup();
      const onClick = vi.fn();
      const ref = createRef<HTMLButtonElement>();
      const { container, rerender } = render(
        <Button size="lg" variant="secondary" ref={ref} className="h-12" onClick={onClick}>
          Save
        </Button>,
      );
      const button = screen.getByRole("button", { name: "Save" });
      expect(ref.current).toBe(button);
      expect(button.classList.contains("h-12")).toBe(true);
      expect(button.classList.contains(id === "cf" ? "h-11" : "h-10")).toBe(false);
      expect(button.className).toContain(`bg-(--${id}-secondary)`);
      expect(button.getAttribute("type")).toBe("button");
      await user.tab();
      expect(document.activeElement).toBe(button);
      await user.keyboard("{Enter} ");
      expect(onClick).toHaveBeenCalledTimes(2);
      await checkAccessibility(container);
      rerender(
        <Button disabled onClick={onClick} variant="danger">
          Save
        </Button>,
      );
      await user.click(button);
      expect(onClick).toHaveBeenCalledTimes(2);
    });

    test("Input keeps its label, validation state and native editing behavior", async () => {
      const ref = createRef<HTMLInputElement>();
      const { container } = render(
        <label htmlFor="domain">
          Domain
          <Input id="domain" ref={ref} size="sm" aria-invalid className="custom" />
        </label>,
      );
      const input = screen.getByRole("textbox", { name: "Domain" });
      expect(ref.current).toBe(input);
      expect(input.getAttribute("aria-invalid")).toBe("true");
      expect(input.className).toContain("custom");
      expect(input.className).toContain("h-8");
      await userEvent.setup().type(input, "example.org");
      expect(ref.current?.value).toBe("example.org");
      await checkAccessibility(container);
    });

    test("Badge exposes its status text, hides the dot and skips the tab order", async () => {
      const ref = createRef<HTMLSpanElement>();
      const { container, rerender } = render(
        <Badge ref={ref} dot variant="success" className="custom">
          Active
        </Badge>,
      );
      expect(ref.current).toBe(screen.getByText("Active"));
      expect(ref.current?.className).toContain("custom");
      expect(ref.current?.className).toContain(`bg-(--${id}-success-bg)`);
      expect(ref.current?.firstElementChild?.getAttribute("aria-hidden")).toBe("true");
      await userEvent.setup().tab();
      expect(document.activeElement).toBe(document.body);
      rerender(<Badge variant="warning">Pending</Badge>);
      expect(screen.getByText("Pending").childElementCount).toBe(0);
      await checkAccessibility(container);
    });

    test("Card leaves semantics and keyboard interaction to its content", async () => {
      const ref = createRef<HTMLDivElement>();
      const { container } = render(
        <Card ref={ref} variant="subtle" className="custom">
          <a href="#details">Details</a>
        </Card>,
      );
      expect(ref.current).toBe(container.firstChild);
      expect(ref.current?.className).toContain("custom");
      expect(ref.current?.className).toContain(`bg-(--${id}-subtle)`);
      await userEvent.setup().tab();
      expect(document.activeElement).toBe(screen.getByRole("link"));
      await checkAccessibility(container);
    });

    test("Table preserves headers, caption and focusable cells in compact mode", async () => {
      const ref = createRef<HTMLTableElement>();
      const { container } = render(
        <Table density="compact" ref={ref} className="custom">
          <caption>Projects</caption>
          <thead>
            <tr>
              <th scope="col">Name</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <a href="#alpha">Alpha</a>
              </td>
            </tr>
          </tbody>
        </Table>,
      );
      expect(ref.current).toBe(screen.getByRole("table", { name: "Projects" }));
      expect(ref.current?.className).toContain("custom");
      expect(ref.current?.className).toContain("py-1.5");
      expect(screen.getByRole("columnheader").textContent).toBe("Name");
      await userEvent.setup().tab();
      expect(document.activeElement).toBe(screen.getByRole("link"));
      await checkAccessibility(container);
    });

    test("Dialog labels its popup, traps focus, closes on Escape and restores focus", async () => {
      const user = userEvent.setup();
      const ref = createRef<HTMLDivElement>();
      render(
        <>
          <Dialog
            ref={ref}
            className="custom"
            size="sm"
            trigger={<Button>Manage</Button>}
            title="Manage site"
            description="Edit site settings"
          >
            <DialogClose render={<Button>Done</Button>} />
          </Dialog>
          <button type="button">Outside</button>
        </>,
      );
      const trigger = screen.getByRole("button", { name: "Manage" });
      await user.tab();
      await user.keyboard("{Enter}");
      const popup = await screen.findByRole("dialog", {
        name: "Manage site",
        description: "Edit site settings",
      });
      expect(ref.current).toBe(popup);
      expect(popup.className).toContain("custom");
      expect(popup.className).toContain("max-w-sm");
      await waitFor(() => expect(popup.contains(document.activeElement)).toBe(true));
      for (let i = 0; i < 3; i++) {
        await user.tab();
        await waitFor(() => expect(popup.contains(document.activeElement)).toBe(true));
      }
      await checkAccessibility(popup);
      await user.keyboard("{Escape}");
      await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
      await waitFor(() => expect(document.activeElement).toBe(trigger));
      await user.click(trigger);
      await user.click(await screen.findByRole("button", { name: "Done" }));
      await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    });
  },
);

describe.each([
  { id: "cf", Switch: CfSwitch, Tabs: CfTabs },
  { id: "id", ...idiom },
  { id: "vc", Switch, Tabs },
])("$id interactive controls", ({ Switch, Tabs }) => {
  test("Switch toggles with Space and respects disabled state", async () => {
    const user = userEvent.setup();
    const ref = createRef<HTMLInputElement>();
    const { container, rerender } = render(
      <Switch ref={ref} className="custom" label="Automatic updates" />,
    );
    const control = screen.getByRole("switch", { name: "Automatic updates" });
    expect(ref.current).toBe(control);
    expect(control.classList.contains("custom")).toBe(true);
    await user.tab();
    await user.keyboard(" ");
    expect(ref.current?.checked).toBe(true);
    rerender(<Switch ref={ref} disabled label="Automatic updates" />);
    await user.click(control);
    expect(ref.current?.checked).toBe(true);
    await checkAccessibility(container);
  });
  test("Tabs keep disabled choices discoverable without activating them", async () => {
    const user = userEvent.setup();
    const ref = createRef<HTMLDivElement>();
    const change = vi.fn();
    const { container } = render(
      <Tabs
        ref={ref}
        label="Projects"
        className="custom"
        onValueChange={change}
        items={[
          { id: "mine", label: "Mine", content: "My projects" },
          { id: "private", label: "Private", content: "Private projects", disabled: true },
          { id: "shared", label: "Shared", content: "Shared projects" },
        ]}
      />,
    );
    expect(ref.current).toBe(container.firstChild);
    expect(ref.current?.classList.contains("custom")).toBe(true);
    await user.tab();
    await user.keyboard("{ArrowRight}");
    expect(document.activeElement).toBe(screen.getByRole("tab", { name: "Private" }));
    await user.keyboard("{Enter}");
    expect(screen.getByRole("tab", { name: "Mine" }).getAttribute("aria-selected")).toBe("true");
    await user.keyboard("{ArrowRight}");
    expect(document.activeElement).toBe(screen.getByRole("tab", { name: "Shared" }));
    expect(change).not.toHaveBeenCalled();
    await user.keyboard("{Enter}");
    expect(change).toHaveBeenCalledWith("shared");
    expect(screen.getByRole("tabpanel", { name: "Shared" }).textContent).toBe("Shared projects");
    await checkAccessibility(container);
  });
});

test("project settings report failed saves and retry with the latest edits", async () => {
  const user = userEvent.setup();
  const onSave = vi.fn().mockRejectedValueOnce(new Error("Offline")).mockResolvedValue(undefined);
  render(<ProjectSettings initial={{ name: "Studio" }} onSave={onSave} />);
  const field = screen.getByRole("textbox", { name: "Project name" });
  const save = screen.getByRole("button", { name: "Save changes" });
  await user.click(save);
  await screen.findByText("Save failed. Try again.");
  await user.type(field, " One");
  await user.click(screen.getByRole("switch"));
  await user.click(save);
  await screen.findByText("Saved");
  expect(onSave).toHaveBeenLastCalledWith(
    expect.objectContaining({ name: "Studio One", alerts: false }),
  );
});
