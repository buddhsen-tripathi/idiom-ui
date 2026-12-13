import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { type ComponentType, createRef } from "react";
import { renderToString } from "react-dom/server";
import { expect, test, vi } from "vitest";
import { catalog } from "../docs/catalog";
import { Banner } from "../registry/cf/banner";
import { Checkbox } from "../registry/cf/checkbox";
import { ClipboardText } from "../registry/cf/clipboard-text";
import { CodeHighlighted } from "../registry/cf/code-highlighted";
import { Collapsible } from "../registry/cf/collapsible";
import { Field } from "../registry/cf/field";
import { InlineCopyText } from "../registry/cf/inline-copy-text";
import { Pagination } from "../registry/cf/pagination";
import { Radio } from "../registry/cf/radio";
import { SankeyChart } from "../registry/cf/sankey-chart";
import { SensitiveInput } from "../registry/cf/sensitive-input";
import { Switch } from "../registry/cf/switch";
import { TagInput } from "../registry/cf/tag-input";
import { TimeseriesChart } from "../registry/cf/timeseries-chart";
import { Toast } from "../registry/cf/toast";

const examples = import.meta.glob<ComponentType>("../docs/examples/cf/*.tsx", {
  eager: true,
  import: "default",
});
test.each(catalog)("$title example renders and passes axe", async ({ slug }) => {
  const Example = examples[`../docs/examples/cf/${slug}.tsx`];
  if (!Example) throw new Error(`Missing preview: ${slug}`);
  const { container } = render(<Example />);
  expect(container.firstElementChild).not.toBeNull();
  const { violations } = await axe.run(container, {
    rules: { "color-contrast": { enabled: false } },
  });
  expect(violations.map((issue) => issue.id)).toEqual([]);
});

test("field validation is associated with the native control", () => {
  render(
    <Field label="Project" hint="A name" error="Choose another name">
      {(attrs) => <input {...attrs} />}
    </Field>,
  );
  const input = screen.getByRole("textbox", {
    name: "Project",
    description: "Choose another name",
  });
  expect(input.getAttribute("aria-invalid")).toBe("true");
});

test("native controls handle keyboard toggling and mutually exclusive choices", async () => {
  const user = userEvent.setup();
  render(
    <>
      <Checkbox label="Updates" />
      <Switch label="Alerts" />
      <Radio name="scope" label="All" defaultChecked />
      <Radio name="scope" label="Mine" />
    </>,
  );
  await user.tab();
  await user.keyboard(" ");
  expect(screen.getByRole<HTMLInputElement>("checkbox").checked).toBe(true);
  await user.tab();
  await user.keyboard(" ");
  expect(screen.getByRole<HTMLInputElement>("switch").checked).toBe(true);
  await user.click(screen.getByLabelText("Mine"));
  expect(screen.getByLabelText<HTMLInputElement>("All").checked).toBe(false);
});

test("sensitive input toggles visibility without changing the value", async () => {
  const user = userEvent.setup();
  const ref = createRef<HTMLInputElement>();
  render(<SensitiveInput ref={ref} aria-label="Secret" defaultValue="test value" />);
  expect(ref.current?.type).toBe("password");
  await user.click(screen.getByRole("button", { name: "Show value" }));
  expect(ref.current?.type).toBe("text");
  await user.click(screen.getByRole("button", { name: "Hide value" }));
  expect(ref.current?.value).toBe("test value");
  expect(ref.current?.type).toBe("password");
});

test("tag input ignores duplicates and accepts trimmed values", async () => {
  const user = userEvent.setup();
  const update = vi.fn();
  render(<TagInput aria-label="Topics" defaultTags={["web"]} onTagsChange={update} />);
  await user.type(screen.getByRole("textbox"), "web, data {Enter}");
  expect(update).toHaveBeenCalledExactlyOnceWith(["web", "data"]);
  await user.click(screen.getByRole("button", { name: "Remove web" }));
  expect(update).toHaveBeenLastCalledWith(["data"]);
});

test("controlled pagination requests a change and respects range boundaries", async () => {
  const change = vi.fn();
  const user = userEvent.setup();
  const { rerender } = render(<Pagination page={1} pages={2} onPageChange={change} />);
  await user.click(screen.getByRole("button", { name: "Previous page" }));
  expect(change).not.toHaveBeenCalled();
  await user.click(screen.getByRole("button", { name: "Next page" }));
  expect(change).toHaveBeenCalledWith(2);
  expect(screen.getByRole<HTMLInputElement>("textbox", { name: "Page number" }).value).toBe("1");
  rerender(<Pagination page={2} pages={2} />);
  expect(screen.getByRole<HTMLButtonElement>("button", { name: "Next page" }).disabled).toBe(true);
});

test("collapsible retains its native disclosure state and user classes", async () => {
  const ref = createRef<HTMLDetailsElement>();
  render(
    <Collapsible ref={ref} className="extra" summary="More">
      Details
    </Collapsible>,
  );
  await userEvent.setup().click(screen.getByText("More"));
  expect(ref.current?.open).toBe(true);
  expect(ref.current?.classList.contains("extra")).toBe(true);
});

test("danger banner and persistent notification convey status and support dismissal", async () => {
  const dismiss = vi.fn();
  render(
    <>
      <Banner tone="danger">Failure</Banner>
      <Toast duration={0} onDismiss={dismiss}>
        Saved
      </Toast>
    </>,
  );
  expect(screen.getByRole("alert").textContent).toContain("Failure");
  await userEvent.setup().click(screen.getByRole("button", { name: "Dismiss notification" }));
  expect(dismiss).toHaveBeenCalledTimes(1);
  expect(screen.queryByText("Saved")).toBeNull();
});

test.each([ClipboardText, InlineCopyText])(
  "copy actions report success and browser refusal",
  async (Copy) => {
    const user = userEvent.setup();
    const clipboard = vi
      .spyOn(navigator.clipboard, "writeText")
      .mockResolvedValueOnce(undefined)
      .mockRejectedValueOnce(new Error("Denied"));
    render(<Copy text="example.net" />);
    await user.click(screen.getByRole("button"));
    expect(clipboard).toHaveBeenCalledWith("example.net");
    expect(screen.getByText("Copied")).toBeDefined();
    await user.click(screen.getByRole("button"));
    expect(screen.getByText("Copy failed")).toBeDefined();
    clipboard.mockRestore();
  },
);

test("the highlighter treats markup as text", () => {
  const code = "<b>const enabled = true;</b>";
  const { container } = render(<CodeHighlighted code={code} />);
  expect(container.textContent).toBe(code);
  expect(container.querySelector("b")).toBeNull();
});

test("zero-valued chart data avoids invalid SVG geometry", () => {
  const { container } = render(
    <>
      <TimeseriesChart label="Cache" points={[{ time: "May", value: 0 }]} />
      <SankeyChart label="Flows" links={[{ from: "a", to: "b", value: 0 }]} />
    </>,
  );
  expect(container.innerHTML).not.toMatch(/NaN|Infinity/);
  expect(screen.getByText("No data")).toBeDefined();
});

test("chart titles survive server rendering as single text nodes", () => {
  const markup = renderToString(
    <>
      <TimeseriesChart label="Requests" points={[{ time: "Jan", value: 7 }]} />
      <SankeyChart label="Traffic" links={[{ from: "Web", to: "Edge", value: 14 }]} />
    </>,
  );
  expect(markup).toContain("<title>Jan: 7</title>");
  expect(markup).toContain("<title>Web → Edge: 14</title>");
});

test("time series keep separate fills and expose the values behind each plot", () => {
  const points = [
    { time: "Morning", value: -4 },
    { time: "Evening", value: 6 },
  ];
  const { container } = render(
    <>
      <TimeseriesChart label="Net change" metric={0} points={points} />
      <TimeseriesChart label="Weekly change" points={points} />
      <TimeseriesChart label="No samples" points={[]} />
    </>,
  );
  expect(screen.getByText("No data")).toBeDefined();
  expect(screen.getByText("0", { selector: "strong" })).toBeDefined();
  expect(screen.getAllByRole("listitem").map((item) => item.textContent)).toEqual([
    "Morning: -4",
    "Evening: 6",
    "Morning: -4",
    "Evening: 6",
  ]);
  const ids = Array.from(container.querySelectorAll("linearGradient"), (element) => element.id);
  expect(new Set(ids).size).toBe(2);
  expect(
    Array.from(container.querySelectorAll("polygon"), (element) => element.getAttribute("fill")),
  ).toEqual(ids.map((id) => `url(#${id})`));
});
