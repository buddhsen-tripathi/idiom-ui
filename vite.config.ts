import { readFileSync } from "node:fs";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  define: { global: "globalThis" },
  resolve: { alias: [{ find: /^react-native$/, replacement: "react-native-web" }] },
  plugins: [
    react(),
    tailwindcss(),
    {
      name: "preview-doc-routes",
      config(_, { isPreview }) {
        if (isPreview) return { appType: "mpa" };
      },
      configurePreviewServer(server) {
        // Vite preview does not interpret Cloudflare's static asset redirects.
        const rules = readFileSync("dist/_redirects", "utf8")
          .trim()
          .split("\n")
          .map((line) => {
            const [from = "", to = "", status] = line.split(" ");
            return { from, to, status: Number(status) };
          });
        server.middlewares.use((request, response, next) => {
          const { pathname, search } = new URL(request.url ?? "/", "http://localhost");
          const rule = rules.find(({ from }) =>
            from.endsWith("*") ? pathname.startsWith(from.slice(0, -1)) : pathname === from,
          );
          if (!rule) return next();
          const target =
            rule.to.replace(":splat", () => pathname.slice(rule.from.length - 1)) + search;
          if (rule.status === 200) {
            request.url = target;
            return next();
          }
          response.writeHead(rule.status, { Location: target });
          response.end();
        });
      },
    },
  ],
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
