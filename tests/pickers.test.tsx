import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { DatePicker } from "../registry/cf/date-picker";
import { Select } from "../registry/cf/select";

test("calendar handles leap days, bounds, form changes and reset", async () => {
  const user = userEvent.setup();
  const ref = createRef<HTMLInputElement>();
  const change = vi.fn();
  const value = vi.fn();
  const { container } = render(
    <form>
      <DatePicker
        aria-label="Start date"
        ref={ref}
        name="start"
        min="2024-02-28"
        max="2024-03-01"
        defaultValue="2024-02-28"
        onChange={change}
        onValueChange={value}
        className="custom"
      />
      <button type="reset">Reset</button>
    </form>,
  );
  const form = container.querySelector("form");
  if (!form) throw new Error("Missing form");
  const trigger = screen.getByRole("button", { name: /Start date/ });
  expect(trigger.classList.contains("custom")).toBe(true);
  await user.click(trigger);
  expect(
    screen.getByRole<HTMLButtonElement>("button", { name: "February 27, 2024" }).disabled,
  ).toBe(true);
  expect(screen.getByRole<HTMLButtonElement>("button", { name: "March 2, 2024" }).disabled).toBe(
    true,
  );
  await user.click(screen.getByRole("button", { name: "February 29, 2024" }));
  expect(ref.current?.value).toBe("2024-02-29");
  expect(change).toHaveBeenCalledOnce();
  expect(value).toHaveBeenCalledWith("2024-02-29");
  expect(new FormData(form).getAll("start")).toEqual(["2024-02-29"]);
  await user.click(trigger);
  await user.click(screen.getByRole("button", { name: "Clear" }));
  expect(ref.current?.value).toBe("");
  expect(change).toHaveBeenCalledTimes(2);
  expect(value).toHaveBeenLastCalledWith("");
  expect(new FormData(form).get("start")).toBe("");
  await user.click(screen.getByText("Reset"));
  await waitFor(() => expect(trigger.textContent).toBe("February 28, 2024"));
});

test("select preserves option values, disabled groups and the native form field", async () => {
  const user = userEvent.setup();
  const ref = createRef<HTMLSelectElement>();
  const change = vi.fn();
  const value = vi.fn();
  const { container } = render(
    <form>
      <label htmlFor="duration">Duration</label>
      <Select
        id="duration"
        name="duration"
        ref={ref}
        defaultValue="a"
        className="custom"
        onChange={change}
        onValueChange={value}
      >
        <option value="a">One hour</option>
        <option value="b">Two hours</option>
        <optgroup label="Unavailable" disabled>
          <option value="c">Three hours</option>
        </optgroup>
      </Select>
      <button type="reset">Reset</button>
    </form>,
  );
  const form = container.querySelector("form");
  if (!form) throw new Error("Missing form");
  const select = screen.getByRole("combobox", { name: "Duration" });
  expect(select.classList.contains("custom")).toBe(true);
  await user.click(select);
  expect(
    (await screen.findByRole("option", { name: "Three hours" })).getAttribute("aria-disabled"),
  ).toBe("true");
  await user.click(screen.getByRole("option", { name: "Two hours" }));
  expect(ref.current?.value).toBe("b");
  expect(change).toHaveBeenCalledOnce();
  expect(value).toHaveBeenCalledWith("b");
  expect(new FormData(form).getAll("duration")).toEqual(["b"]);
  await user.click(screen.getByText("Reset"));
  await waitFor(() => expect(select.textContent).toBe("One hour"));
});
