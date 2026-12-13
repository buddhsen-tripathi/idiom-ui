# Working on idiom

- Read README.md and CONTRIBUTING.md. Preserve the clean-room approach, shared component API, small dependency set and independence notices.
- Work in `registry/` for copyable source and `docs/` for the Vite site. Keep company assets and shadcn/ui components out of both.
- Use the two-letter site ID from `collections.json` across paths, names and tokens. Update examples and tests alongside component changes. Use `pnpm registry:update` to refresh `registry.json`. Run `pnpm registry` to regenerate install files. Leave `public/r/` and `dist/` out of source control.
- Use pnpm. Run `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build` and `pnpm test:e2e`. Check both themes and keyboard navigation for UI changes.
- Keep local environment details, credentials, personal notes and generated artifacts out of contributions.
