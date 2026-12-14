import { cleanup } from "@testing-library/react";
import { afterEach, beforeAll, vi } from "vitest";

// jsdom lacks canvas support. Playwright checks rendered frames and color contrast.
beforeAll(() => {
  const context = vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
  return () => context.mockRestore();
});

afterEach(cleanup);
