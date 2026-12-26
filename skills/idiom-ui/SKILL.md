---

name: idiom-ui
description: Build, install and theme Idiom animated UI components and SVG icons for React, or use its React Native components.
---

# Build with Idiom UI

Use Idiom for the requested UI. Keep the app’s existing data flow, styling conventions, and unrelated components intact. If you only have chat access, give the user the commands, file paths, and code to apply.

Use Idiom’s original components and icons. Keep motion subtle and honor reduced motion. Browse https://idiom.buddhsen.com/id/overview and https://idiom.buddhsen.com/id/icons to choose an interaction.

For machine-readable documentation, start at https://idiom.buddhsen.com/llms.txt or look up the export and platform in https://idiom.buddhsen.com/catalog.json. Fetch the item's Markdown URL for its example and props, then use its registry URL for the installable source and dependencies.

## Component slugs

activity-heatmap, agent-task-card, api-key-manager, badge, bill-split, button, card, checkbox, console-sidebar, date-range-picker, deployment-timeline, dialog, dropdown, environment-editor, filter-builder, inline-edit, input-area, input, ledger-sidebar, member-access, membership-pass, parallel-run, particle-chart, postcard-deck, project-panel, radio, report-stack, run-badge, signature-card, switch, table, tabs, task-checklist, week-agenda, workspace-sidebar

## Animated icons

agenda, archive, arrow, asterisk, autocomplete, badge, banner, bell, book, bookmark, bot, branch, breadcrumbs, button-group, button, calendar, card, chart, check, checkbox, checklist, chevrons, clipboard-text, clipboard, clock, close, cloud, code-window, code, coins, collapse, collapsible, combobox, command, compass, console, contents, copy, credit-card, cube, dashboard, database, date-range, date, dialog, diamond, document, dollar, down, download, dropdown, duplicate, edit, empty, external, eye, field, filter, flag, flask, flow, folder, gauge, globe, grid, grip, heart, heatmap, help, hide, home, hourglass, inbox, input-area, input-group, input, key, layer-card, layer-dialog, layers, ledger, levels, library, line-chart, link, list, loader, lock, medal, menu, meter, model, moon, more, next, orbit, outbox, outline, pagination, palette, panel-right, panel, parallel, particles, password, pause, people, plus, popover, postcards, pulse, radio, receipt, recent, replay, reply, reports, resources, scan, search, select, send, server, settings, shield, shine, sidebar, signal, signature, skeleton, slider, sliders, snowflake, spark, stack, star, sun, switch, table, tabs, tag-input, tasks, terminal, toast, toolbar, tooltip, trash, trend, variable, workspace

## Add a component

For an animated SVG icon, install `https://idiom.buddhsen.com/r/id/icons/{slug}.json` or copy the two listed files. Import `SendIcon` from `@/components/idiom/id/icons/send` for example. Place it in a labeled button or link for pointer, focus and click motion. Use `size`, `strokeWidth` and `color` for appearance. Use `variant="duotone"` for a tinted secondary layer that follows the icon color at 20% opacity. Override it with `secondaryColor` and `secondaryOpacity` (0–1). Set `motion="off"` for a still icon. Icons require only React and TypeScript.

For React Native or Expo, use `id/postcard-deck`, `id/week-agenda` or `id/run-badge`. Copy the component and `internal/native.ts` from the corresponding registry JSON, or use an existing configured CLI. Keep the relative imports. Use native `style` and `colors` props, respect reduced motion and test gestures on a device or simulator. Skip the web setup, CSS and kit instructions below for native apps.

For the animated Idiom examples, import the featured export from the matching `id` file. Use `DayNightSwitch` from `switch`, `PixelAvatar` from `input`, `EventStream` from `badge`, `LayoutSelector` from `radio` and `DocumentFolder` from `checkbox`. The same files also export their shared controls.

Check for React 19, TypeScript, Tailwind CSS v4, and existing Idiom files. Reuse installed source and respect local changes. For a new component, substitute the slug in `https://idiom.buddhsen.com/r/id/{slug}.json`. Read the registry item's source or local types to confirm exports, props, and events. If you cannot access either, ask for the relevant file before guessing a custom API.

For an app with `components.json`, use its aliases and package manager. The shadcn CLI copies source. Idiom needs no runtime package or shadcn/ui components.

```sh
npx shadcn add https://idiom.buddhsen.com/r/id/button.json
```

```tsx
import { Button } from "@/components/idiom/id/button";

export function Save() {
  return <Button type="submit">Save changes</Button>;
}
```

For manual installation, copy each `files[].content` to its `target`, resolving `@components` to the app’s components folder. Keep the relative paths, CSS imports, and client directives. Install the listed dependencies. Ensure Tailwind scans the copied files.

## Customize

For an individual component, keep its defaults unless customization is requested. Import `idiom/lib/custom.css` once to map an existing compatible theme. See https://idiom.buddhsen.com/id/theming/use-your-theme for the variable names.

To customize a set of controls, use https://idiom.buddhsen.com/id/playground and install https://idiom.buddhsen.com/r/id/kit.json. Save the exported ui.tsx in components/idiom. Import `Theme` from `@/components/idiom/ui` and wrap the screen in `<Theme dark={dark}>`.

Verify the requested interactions, keyboard focus, narrow layouts, and light and dark modes. Report what you actually tested.
