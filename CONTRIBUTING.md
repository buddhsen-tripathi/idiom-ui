# Contributing to idiom

Use the [local setup](README.md#run-locally) to preview changes. Keep each contribution focused. Include the problem, the visible or behavioral change and the checks you ran.

## Design and ownership

- Study public interfaces for general patterns of hierarchy, density and interaction. Implement them independently. Never port source, even from an open-source reference design system.
- Use generic example data, original icons and illustrations, system fonts or open-licensed fonts. Leave company logos, proprietary fonts, screenshots and other brand assets out of the repository.
- Describe each collection as inspired by the product. Include an explicit independence and non-endorsement notice in the README and the collection's docs.
- Keep the source easy to own. Use React and native HTML for basic controls, Base UI for complex interactive controls, and the shared class helper. Document the reason for any additional dependency. The shadcn CLI is only an installer.

## Choosing components

Start with a real task. Prefer an example that demonstrates a meaningful interaction, failure recovery or data visualization. Keep example navigation local so trying a control never changes the docs route. Keep actual navigation working for consumers.

Idiom originals live in `registry/id/` with metadata in `originals`. Reuse the collection’s Dropdown or Select for menus, including those inside popovers. Test the install in isolation and check that closing a nested menu returns focus to its trigger.

Give every Idiom component an interaction that explains a change in the underlying data or task. Demonstrate the trigger, the result and what happens if someone interrupts the animation. Test the demo on its own and alongside other components in the gallery. Keep every action usable with reduced motion.

## Add a component

1. Write a typed named export and props type in `registry/<collection>/<slug>.tsx`. Follow the Button pattern for forwarded refs, native props and merged class names. Specify default values, use semantic HTML and cover focus, keyboard and disabled behavior.
2. Import `./theme.css` and `../lib/utils`. Define tokens in the collection theme for both modes and expose them through the optional `semantic.css` Tailwind entry point. Use complete Tailwind v4 class strings so the scanner can find them in a consuming app.
3. Run `pnpm registry:update` after adding or renaming a file or changing dependencies. The build follows relative TypeScript and CSS imports from each component and its Usage example to assemble the CLI install and Source tab. Keep reusable files under `registry/` and demo data in `docs/examples/`. Featured exports that share a file with a basic control are listed in `registry/id/showcase.json`. Commit the regenerated `registry.json` and any component list changes in [SKILL.md](skills/idiom-ui/SKILL.md). The build publishes a copy at `/SKILL.md` and checks that the list matches the registry. Run `pnpm registry` after source edits to refresh install files and the Source view.
4. Add a typed example to `docs/examples/<id>/<slug>.tsx` and a short gallery summary, description, group and prop table to `docs/catalog.ts`. The site renders the example and shows its source with the installed import path. Use native elements or the item’s own dependencies so the example works after a single install.
5. Test the ref, class overrides, variants, interaction and axe results in Vitest. Exercise the built page and files in Playwright. Check keyboard-only use and narrow screens in each theme.

## React Native components

Use the React Native group and import from `react-native` in the component entry. The registry follows the native imports and omits the web styles and utilities. Forward a View ref and merge the caller’s style last. Use the helpers in `registry/id/internal/native.ts` for palette and reduced motion. Include the component and its example in the React Native lint override in `biome.json`. Test the copied files in a clean Expo app and verify the same example through the browser preview.

## Add a collection

Reserve exactly two lowercase letters in `collections.json` and include a display title and an array of any legacy aliases. The optional `logo` URL is only for the docs picker, which falls back to the collection ID. For example, Cloudflare uses `cf`. Create `registry/<id>/` and use the same ID for the theme prefix, such as `--cf-primary`. Match the existing component names, public props, defaults and keyboard behavior. Keep differences in tokens and styling. Register each item separately so an app can install one component at a time. Use the optional `--idiom-*` variables from [custom.css](registry/lib/custom.css) with collection-specific fallbacks in both modes. Leave that stylesheet out of component imports so the app controls whether it uses a custom theme.

Run `pnpm registry:update`. Add the ID and corresponding examples to the `collections` array in `docs/collection.tsx`, using the metadata in `collections.json`. The picker uses these records for routing and preserves a shared component or guide. It opens the overview for components missing in the destination collection. Check the theme guide and disclaimer for the new collection. Extend the browser suite to exercise the new collection and run the component behavior tests against every implementation. Add a shared demonstration in `docs/compare.tsx` when a component has multiple implementations.

## Verify the change

```sh
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm test:e2e
```

For registry changes, run `npx shadcn registry validate` in the repository as an extra compatibility check. Test an install from the local server in a fresh Tailwind v4 app using the [README instructions](README.md#start-with-one-component). Build the app and check both themes. Never commit generated `public/r/` items, build output or test traces.
