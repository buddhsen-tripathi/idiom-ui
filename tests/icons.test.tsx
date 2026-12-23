import { render, screen } from "@testing-library/react";
import { createRef } from "react";
import { expect, test } from "vitest";
import { BellIcon } from "../registry/id/icons/bell";

test("icons forward SVG attributes and refs and are decorative unless labeled", () => {
  const ref = createRef<SVGSVGElement>();
  const { rerender } = render(
    <BellIcon ref={ref} motion="off" className="alarm" size={36} strokeWidth={2} />,
  );
  expect(ref.current?.getAttribute("aria-hidden")).toBe("true");
  expect(ref.current?.getAttribute("width")).toBe("36");
  expect(ref.current?.getAttribute("stroke-width")).toBe("2");
  expect(ref.current?.classList.contains("alarm")).toBe(true);
  rerender(<BellIcon ref={ref} aria-label="Notifications" />);
  expect(ref.current?.getAttribute("stroke-width")).toBe("1.5");
  expect(screen.getByRole("img", { name: "Notifications" })).toBe(ref.current);
  expect(ref.current?.hasAttribute("aria-hidden")).toBe(false);
});

test("duotone is opt-in and keeps the secondary paint separate from the stroke", () => {
  const { container, rerender } = render(<BellIcon motion="off" />);
  const secondary = () => container.querySelector('[data-tone="secondary"]');
  expect(secondary()).toBeNull();
  rerender(<BellIcon motion="off" variant="duotone" />);
  expect(secondary()?.getAttribute("color")).toBe("currentColor");
  expect(secondary()?.getAttribute("opacity")).toBe("0.2");
  rerender(
    <BellIcon
      motion="off"
      variant="duotone"
      color="#212121"
      secondaryColor="#ff753c"
      secondaryOpacity={0}
    />,
  );
  expect(secondary()?.getAttribute("color")).toBe("#ff753c");
  expect(secondary()?.getAttribute("opacity")).toBe("0");
  expect(container.querySelector("svg")?.getAttribute("color")).toBe("#212121");
});
