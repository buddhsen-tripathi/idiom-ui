import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  define: { global: "globalThis" },
  resolve: { alias: [{ find: /^react-native$/, replacement: "react-native-web" }] },
  plugins: [react(), tailwindcss()],
  build: {
    license: { fileName: "third-party-licenses.md" },
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: "icons", test: /registry\/id\/(icons\/|internal\/motion-icon\.tsx$)/ },
            { name: "theme-presets", test: /theme-presets\.json$/ },
          ],
        },
      },
    },
  },
  test: {
    environment: "jsdom",
    include: ["tests/**/*.test.{ts,tsx}"],
    setupFiles: ["./tests/setup.ts"],
  },
});
