---

name: idiom-ui
description: Use when someone asks to build, install, theme, or switch React and React Native components with Idiom UI, including its id, cf, and vc collections.
---

# Build with Idiom UI

Use Idiom for the requested UI. Keep the app’s existing data flow, styling conventions, and unrelated components intact. If you only have chat access, give the user the commands, file paths, and code to apply.

## Choose a design

A collection controls layout and behavior. A theme controls colors, typography, corners, and shadows. For example, a request for a blue Cloudflare button means the `cf` button with a blue theme. Follow the requested collection or the one already in use. Default to Idiom (`id`) for a new design.

If a collection lacks a requested component, explain the closest available option before mixing designs.

## Component slugs

- All collections share badge, button, card, checkbox, dialog, dropdown, input, input-area, radio, switch, table, tabs.
- Idiom (`id`) also has activity-heatmap, agent-task-card, api-key-manager, console-sidebar, date-range-picker, deployment-timeline, environment-editor, filter-builder, inline-edit, ledger-sidebar, member-access, parallel-run, particle-chart, postcard-deck, project-panel, report-stack, run-badge, signature-card, task-checklist, week-agenda, workspace-sidebar.
- Cloudflare (`cf`) also has autocomplete, banner, breadcrumbs, button-group, chart, clipboard-text, code-highlighted, collapsible, combobox, command-palette, date-picker, date-range-picker, delete-resource, empty, field, inline-copy-text, input-group, layer-card, layer-dialog, loader, meter, pagination, popover, resource-list, sankey-chart, select, sensitive-input, sidebar, skeleton-line, slider, table-of-contents, tag-input, timeseries-chart, toast, toolbar, tooltip.
- Vercel (`vc`) also has status-filter.

## Add a component

For React Native or Expo, use `id/postcard-deck`, `id/week-agenda` or `id/run-badge`. Copy the component and `internal/native.ts` from the corresponding registry JSON, or use an existing configured CLI. Keep the relative imports. Use native `style` and `colors` props, respect reduced motion and test gestures on a device or simulator. Skip the web setup, CSS and kit instructions below for native apps.

For the animated Idiom examples, import the featured export from the matching `id` file. Use `DayNightSwitch` from `switch`, `PixelAvatar` from `input`, `EventStream` from `badge`, `LayoutSelector` from `radio` and `DocumentFolder` from `checkbox`. The same files also export their shared controls.

Check for React 19, TypeScript, Tailwind CSS v4, and existing Idiom files. Reuse installed source and respect local changes. For a new component, substitute the two-letter collection ID and slug in `https://idiom.buddhsen.com/r/{id}/{slug}.json`. Read the registry item's source or local types to confirm exports, props, and events. If you cannot access either, ask for the relevant file before guessing a custom API.

For an app with `components.json`, use its aliases and package manager. The shadcn CLI copies source. Idiom needs no runtime package or shadcn/ui components.

```sh
npx shadcn add https://idiom.buddhsen.com/r/cf/button.json
```

```tsx
import { Button } from "@/components/idiom/cf/button";

export function Save() {
  return <Button type="submit">Save changes</Button>;
}
```

For manual installation, copy each `files[].content` to its `target`, resolving `@components` to the app’s components folder. Keep the relative paths, CSS imports, and client directives. Install the listed dependencies. Ensure Tailwind scans the copied files.

## Customize or switch

For an individual component, keep its defaults unless customization is requested. Import `idiom/lib/custom.css` once to map an existing compatible theme. See https://idiom.buddhsen.com/id/theming/use-your-theme for the variable names.

For switching designs across a screen, install https://idiom.buddhsen.com/r/kit.json with the same CLI. Import the shared controls and `Theme` from `@/components/idiom/ui`. Wrap the screen in `<Theme dark={dark}>`. Change the design import inside `idiom/ui.tsx` to `./id/index`, `./cf/index`, or `./vc/index`. Preserve any custom theme values. The playground at https://idiom.buddhsen.com/id/playground exports this file.

Verify the requested interactions, keyboard focus, narrow layouts, and light and dark modes. Report what you actually tested.
