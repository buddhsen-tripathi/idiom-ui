# Contributing to idiom

Use the [local setup](README.md#run-locally) to preview changes. Keep each contribution focused. Include the problem, the visible or behavioral change and the checks you ran.

## Design and ownership

- Study public interfaces for general patterns of hierarchy, density and interaction. Implement them independently. Never port source, even from an open-source reference design system.
- Use generic example data, original icons and illustrations, system fonts or open-licensed fonts. Leave company logos, proprietary fonts, screenshots and other brand assets out of the repository.
- Design for Idiom. Keep the independence notice and documentation redirects intact.
- Keep the source easy to own. Use React and native HTML for basic controls, Base UI for complex interactive controls, and the shared class helper. Document the reason for any additional dependency. The shadcn CLI is only an installer.

## Choosing components

Start with a real task. Prefer an example that demonstrates a meaningful interaction, failure recovery or data visualization. Keep example navigation local so trying a control never changes the docs route. Keep actual navigation working for consumers.

Idiom components live in `registry/id/` with metadata in `docs/catalog.ts`. Reuse Idiom’s Dropdown for menus, including those inside popovers. Test the install in isolation and check that closing a nested menu returns focus to its trigger.

Give every Idiom component an interaction that explains a change in the underlying data or task. Demonstrate the trigger, the result and what happens if someone interrupts the animation. Test the demo on its own and alongside other components in the gallery. Keep every action usable with reduced motion.

## Add a component

1. Write a typed named export and props type in `registry/id/<slug>.tsx`. Follow the Button pattern for forwarded refs, native props and merged class names. Specify default values, use semantic HTML and cover focus, keyboard and disabled behavior.
2. Import `./theme.css` and `../lib/utils`. Define tokens in the Idiom theme for both modes and expose them through the optional `semantic.css` Tailwind entry point. Use complete Tailwind v4 class strings so the scanner can find them in a consuming app.
3. Run `pnpm registry:update` after adding or renaming a file or changing dependencies. The build follows relative TypeScript and CSS imports from each component and its Usage example to assemble the CLI install and Source tab. Keep reusable files under `registry/` and demo data in `docs/examples/`. Featured exports that share a file with a basic control are listed in `registry/id/showcase.json`. Commit the regenerated `registry.json` and any component list changes in [SKILL.md](skills/idiom-ui/SKILL.md). The build publishes a copy at `/SKILL.md` and checks that the list matches the registry. Run `pnpm registry` after source edits to refresh install files and the Source view.
4. Add a typed example to `docs/examples/id/<slug>.tsx` and a short gallery summary, description, group and prop table to `docs/catalog.ts`. The site renders the example and shows its source with the installed import path. Use native elements or the item’s own dependencies so the example works after a single install.
5. Test the ref, class overrides, variants, interaction and axe results in Vitest. Exercise the built page and files in Playwright. Check keyboard-only use and narrow screens in each theme.

## React Native components

Use the React Native group and import from `react-native` in the component entry. The registry follows the native imports and omits the web styles and utilities. Forward a View ref and merge the caller’s style last. Use the helpers in `registry/id/internal/native.ts` for palette and reduced motion. Include the component and its example in the React Native lint override in `biome.json`. Test the copied files in a clean Expo app and verify the same example through the browser preview.

## Add an animated icon

Draw an original 24 × 24 SVG in `registry/id/icons/<slug>.tsx`. Follow the BellIcon example and pass the SVG parts and animation tracks to `MotionIcon`. Keep tracks at module scope, name each moving part and end in the resting pose. The shared helper handles hover, focus, activation and reduced motion. Keep the two source files independent of stylesheets and other packages.

Use a 1.5-unit stroke with round ends by default. Check the silhouette and spacing at 16, 20 and 24 pixels. Keep the frame steady when the detail inside it can explain the action. A caret moves through a field, a graph draws its next point, and a book turns one page. Reserve checkmarks for actions that actually succeeded.

Design the duotone layer alongside the outline. Pass its geometry to `MotionIcon` through `secondary`. For a moving fill, use `data-follow` with the matching part name and transform origin. Check the fill at rest and in motion with a contrasting color in both themes.

Try each icon in its actual control. Hover can preview the action, while a changed state belongs to the control that owns it. For example, Menu reveals list rows on hover. The drawer shows Close when it opens. Use `holdOnHover` on `MotionIcon` for a preview that holds through hover or keyboard focus, reverses on exit and plays both directions on tap.

Use `pathLength="1"` on each stroke animated with `trace`, `sweep`, `draw` or `reveal`. A trace rewrites a stroke. A sweep passes a gap around a contour. A temporary detail starts with `opacity="0"` and uses `draw`. Check the first and last frames against the resting icon and replay midway through the animation.

The gallery automatically lists files in `registry/id/icons/`. Use the same export in the app or examples and add useful search terms to `docs/icon-catalog.ts`. Describe the action the icon represents in `docs/icon-descriptions.ts`. Keep icons still until the user interacts. Run `pnpm registry:update` and check the CLI item at `/r/id/icons/<slug>.json`. Try replay, keyboard navigation, small sizes, different stroke widths and both color modes. Make sure the copied example reproduces the selected settings.

## Search and documentation

The production build reads the same component metadata, examples and icon drawings as the interactive docs. Keep the summary, props and examples accurate. If you change a guide or a section URL, update `docs/metadata.ts` and `scripts/documents.tsx` so the HTML, Markdown and section routes stay in sync.

Run `pnpm build` and `pnpm preview` to check the page with JavaScript disabled. Compare its Markdown counterpart and registry URL with the interactive example. The public sitemap includes canonical Idiom pages only. Keep documentation redirects working and leave generated files in `dist/`.

## Verify the change

```sh
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm test:e2e
```

For registry changes, run `npx shadcn registry validate` in the repository as an extra compatibility check. Test an install from the local server in a fresh Tailwind v4 app using the [README instructions](README.md#start-with-one-component). Build the app and check both themes. Never commit generated `public/r/` items, build output or test traces.
