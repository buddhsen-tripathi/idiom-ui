import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { Button } from "../registry/id/button";
import { InputArea } from "../registry/id/input-area";

test("the character ring follows uncontrolled edits without swallowing change events or refs", async () => {
  const ref = createRef<HTMLTextAreaElement>();
  const change = vi.fn();
  render(<InputArea ref={ref} defaultValue="hi" onChange={change} showCount maxLength={4} />);
  expect(screen.getByText("2 remaining")).toBeTruthy();
  expect(ref.current).toBe(screen.getByRole("textbox"));
  await userEvent.type(screen.getByRole("textbox"), "!!!");
  expect(change).toHaveBeenCalledTimes(2);
  expect(screen.getByText("0 remaining")).toBeTruthy();
});

test("enabling the character ring includes earlier edits", async () => {
  const { rerender } = render(<InputArea maxLength={5} />);
  await userEvent.type(screen.getByRole("textbox"), "abc");
  rerender(<InputArea maxLength={5} showCount />);
  expect((screen.getByRole("textbox") as HTMLTextAreaElement).value).toBe("abc");
  expect(screen.getByText("2 remaining")).toBeTruthy();
});

test("a controlled character ring follows external value changes and needs a limit", () => {
  const { rerender } = render(<InputArea value="hi" readOnly showCount maxLength={5} />);
  expect(screen.getByText("3 remaining")).toBeTruthy();
  rerender(<InputArea value="" readOnly showCount maxLength={5} />);
  expect(screen.getByText("5 remaining")).toBeTruthy();
  rerender(<InputArea value="" readOnly showCount />);
  expect(screen.queryByText(/remaining/)).toBeNull();
});

test.each([
  [-20, 100],
  [35, 65],
  [130, 0],
])("progress %i stays within the button", (progress, remaining) => {
  render(<Button progress={progress}>Publish</Button>);
  const button = screen.getByRole("button", { name: "Publish" });
  expect(button.querySelector("span")?.style.clipPath).toBe(`inset(0 ${remaining}% 0 0)`);
});

test("the character ring follows a native form reset", async () => {
  const user = userEvent.setup();
  render(
    <form>
      <InputArea defaultValue="hi" showCount maxLength={6} />
      <button type="reset">Reset</button>
    </form>,
  );
  await user.type(screen.getByRole("textbox"), "!");
  expect(screen.getByText("3 remaining")).toBeTruthy();
  await user.click(screen.getByRole("button", { name: "Reset" }));
  expect(screen.getByText("4 remaining")).toBeTruthy();
});
