<div align="center">

<img src="public/mark.svg" alt="Idiom logo" width="72" height="72">

# Idiom UI

**Animated components for React and React Native, plus animated SVG icons for React.**

![React 19](https://img.shields.io/badge/React-19-20232a?logo=react)
![React Native](https://img.shields.io/badge/React_Native-Expo-20232a?logo=react)
![TypeScript 7](https://img.shields.io/badge/TypeScript-7-3178c6?logo=typescript&logoColor=white)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-0f172a?logo=tailwindcss)
[![MIT License](https://img.shields.io/badge/License-MIT-111111)](LICENSE)

[Components](https://idiom.buddhsen.com/id/overview) · [Icons](https://idiom.buddhsen.com/id/icons) · [Playground](https://idiom.buddhsen.com/id/playground) · [Theming](https://idiom.buddhsen.com/id/theming) · [Installation](https://idiom.buddhsen.com/id/installation)

</div>

---

Idiom is a library you copy into your project. Install one component with the shadcn CLI or paste its TypeScript source,
then edit it like any other file in your app.

- **You own the source.** There is no Idiom runtime and no shadcn/ui dependency.
- **Motion with a purpose.** Animations explain a change in the data or the task.
- **Reduced motion works everywhere.** Every action stays usable with animation turned off.
- **Fits your theme.** Use the built-in light and dark themes, a preset or your own colors.
- **Ready for AI agents.** Every component and icon has a Markdown reference.

## What's inside

| Library                       | Requirements                 | Try it                                                                                                                                                                                               |
| ----------------------------- | ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **31 React components**       | React 19 and Tailwind CSS v4 | [Membership pass](https://idiom.buddhsen.com/id/membership-pass), [Activity heatmap](https://idiom.buddhsen.com/id/activity-heatmap), [Particle chart](https://idiom.buddhsen.com/id/particle-chart) |
| **3 React Native components** | React Native or Expo         | [Postcard deck](https://idiom.buddhsen.com/id/postcard-deck), [Week agenda](https://idiom.buddhsen.com/id/week-agenda), [Run badge](https://idiom.buddhsen.com/id/run-badge)                         |
| **150 SVG icons**             | React 19 in a browser        | [Menu](https://idiom.buddhsen.com/id/icons/menu), [Bell](https://idiom.buddhsen.com/id/icons/bell), [Download](https://idiom.buddhsen.com/id/icons/download)                                         |

## Start with one component

**You need** a React TypeScript project with Tailwind CSS v4 and a `components.json`. Use the one you have, or adapt the
[example configuration](docs/components.json) to your aliases.

**1. Install a component and its dependencies**

```bash
npx shadcn add https://idiom.buddhsen.com/r/id/activity-heatmap.json
```

**2. Use it**

```tsx
import { ActivityHeatmap } from "@/components/idiom/id/activity-heatmap";

const days = Array.from({ length: 84 }, (_, i) => ({
  date: new Date(Date.UTC(2026, 0, 5 + i)).toISOString().slice(0, 10),
  counts: { Commits: (i * 17) % 23, Reviews: (i * 3) % 8 },
}));

export function Activity() {
  return <ActivityHeatmap label="Engineering" days={days} defaultTerrain />;
}
```

> [!TIP]
> Choose **Copy example** on a component's page to get the demo's data and interactions.

<details>
<summary><b>Install by hand</b></summary>

<br>

1. Open the component's **Source** tab and run the dependency command.
2. Copy each file to the path shown. Keep the folder structure so relative imports resolve.
3. Make sure Tailwind scans your components directory.

</details>

<details>
<summary><b>Files with two exports</b></summary>

<br>

Some files export both a basic control and the animated example shown in the gallery.

| Install path                                          | Featured export  | Shared control |
| ----------------------------------------------------- | ---------------- | -------------- |
| [id/switch](https://idiom.buddhsen.com/id/switch)     | `DayNightSwitch` | `Switch`       |
| [id/input](https://idiom.buddhsen.com/id/input)       | `PixelAvatar`    | `Input`        |
| [id/badge](https://idiom.buddhsen.com/id/badge)       | `EventStream`    | `Badge`        |
| [id/radio](https://idiom.buddhsen.com/id/radio)       | `LayoutSelector` | `Radio`        |
| [id/checkbox](https://idiom.buddhsen.com/id/checkbox) | `DocumentFolder` | `Checkbox`     |

</details>

## Animated icons

```bash
npx shadcn add https://idiom.buddhsen.com/r/id/icons/bell.json
```

```tsx
import { BellIcon } from "@/components/idiom/id/icons/bell";

export function Notifications({ onOpen }: { onOpen: () => void }) {
  return (
    <button type="button" aria-label="Notifications" onClick={onOpen}>
      <BellIcon size={20} variant="duotone" secondaryColor="#ec6726" secondaryOpacity={0.35} />
    </button>
  );
}
```

Adjust the size, stroke, color and fill in the [gallery](https://idiom.buddhsen.com/id/icons/bell). **Copy example**
includes your settings. To install by hand, copy the drawing and `internal/motion-icon.tsx` from **Source**.

- **No extra packages.** Icons share one helper built on the browser's Web Animations API, with no stylesheet.
- **Plays with its control.** An icon listens to the button or link around it.
- **Outline or duotone.** Icons inherit the text color, with a `1.5` stroke. The duotone fill is 20% opaque unless you set
  `secondaryColor` and `secondaryOpacity` (0–1).
- **Accessible.** Label the control, as above. For a standalone icon that conveys information, set `aria-label` on the SVG.

| `motion`           | When the animation plays            |
| ------------------ | ----------------------------------- |
| `"auto"` (default) | Hover, keyboard focus or activation |
| `"hover"`          | Hover or keyboard focus             |
| `"click"`          | Click, tap or keyboard activation   |
| `"off"`            | Never                               |

All modes respect the user's reduced motion preference.

## React Native

```bash
npx shadcn add https://idiom.buddhsen.com/r/id/postcard-deck.json
```

You can also copy the component and `internal/native.ts` from **Source** into the folders shown. Use **Copy example** to
try the interaction, and adjust the `@/` imports to match your app.

- **Native controls.** Components use React Native's built-in controls and Animated API.
- **Nothing to set up.** They need no Tailwind and no additional packages.
- **Follows the system.** Appearance and reduced motion come from the device.
- **Yours to style.** Use `colors` for the palette and `style` for the root view.

The [mobile gallery](https://idiom.buddhsen.com/id/overview/react-native) previews them through React Native Web.

## Customize the controls

Preview and export a theme in the [playground](https://idiom.buddhsen.com/id/playground). Choose a palette or import CSS or
JSON, then adjust colors, texture, corners, font and shadow. **Use only colors** keeps the default typography, corners and
shadows.

**1. Install the 12 controls used in the playground and its example form**

```bash
npx shadcn add https://idiom.buddhsen.com/r/id/kit.json
```

**2. Download `ui.tsx` from the playground** and replace `components/idiom/ui.tsx` with it.

**3. Wrap your UI in `Theme`**

```tsx
import { Theme } from "@/components/idiom/ui";
import { ProjectSettings } from "@/components/idiom/project-settings";

export function Settings({ dark = false }) {
  return (
    <Theme dark={dark}>
      <ProjectSettings initial={{ name: "Atlas" }} />
    </Theme>
  );
}
```

`Theme` scopes the palette to its children and their menus and dialogs. Pass it your app's dark mode setting.

| To do this                                                   | Use                                                                            |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| Browse original palettes and community presets               | [Theme browser](https://idiom.buddhsen.com/id/theming)                         |
| Connect your existing theme variables                        | [`lib/custom.css`](https://idiom.buddhsen.com/id/theming/use-your-theme)       |
| Use classes such as `bg-primary` and `text-muted-foreground` | [Semantic utilities](https://idiom.buddhsen.com/id/theming/semantic-utilities) |

Check contrast in both modes, and load any custom fonts in your app.

> [!NOTE]
> The [settings form](registry/project-settings.tsx) keeps edits in memory. Pass `onSave` from a client component to
> persist them. Examples use fictional data, and masking an example key only changes its display. Keep real credentials on
> your server.

## Use with an AI agent

[Copy the instructions](https://idiom.buddhsen.com/id/installation/ai-skill) into a chat or your project's custom
instructions, or [download SKILL.md](https://idiom.buddhsen.com/SKILL.md). Then describe the UI you want.

> Add Idiom's activity heatmap to our dashboard. Start in Terrain view, use our palette and show the source breakdown for a
> selected day.

For agents that support the [Skills CLI](https://github.com/vercel-labs/skills), install the
[Idiom skill](skills/idiom-ui/SKILL.md):

```bash
npx skills add buddhsen-tripathi/idiom-ui --skill idiom-ui
```

### Machine-readable docs

| File                                                        | What it holds                                                                                         |
| ----------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| [`llms.txt`](https://idiom.buddhsen.com/llms.txt)           | Documentation index                                                                                   |
| [`llms-full.txt`](https://idiom.buddhsen.com/llms-full.txt) | Every guide and reference in one snapshot                                                             |
| [`catalog.json`](https://idiom.buddhsen.com/catalog.json)   | HTML and Markdown URLs for each page, plus the platform, export and registry URL of installable items |
| Any page URL with `.md`                                     | That page's install command, example and props                                                        |

```bash
curl -fsSL https://idiom.buddhsen.com/id/activity-heatmap.md
```

## Run locally

**You need** Node.js 22.18 or later and pnpm 10.30.1.

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Open the URL Vite prints, normally <http://localhost:5173>. Install links use the current origin, so local previews use your
local registry.

| Command                | Purpose                                                                     |
| ---------------------- | --------------------------------------------------------------------------- |
| `pnpm registry:update` | Refresh the tracked manifest after adding components, icons or dependencies |
| `pnpm registry`        | Validate the manifest and generate install files under `public/r/`          |
| `pnpm lint`            | Check formatting and lint rules                                             |
| `pnpm typecheck`       | Check TypeScript types                                                      |
| `pnpm test`            | Test behavior and accessibility                                             |
| `pnpm build`           | Generate HTML, Markdown, social images, the sitemap and registry in `dist/` |
| `pnpm preview`         | Serve the production build, including the machine-readable docs             |
| `pnpm test:e2e`        | Test the production build in Chromium                                       |

> [!TIP]
> Before your first build, run `pnpm exec playwright install --only-shell chromium`. The build uses Chromium to photograph
> each component for its link preview. Run `pnpm build` before each `pnpm test:e2e`.

### Project structure

```text
registry/id/         Components, with icons in icons/ and shared code in internal/
registry/lib/        Theme scope, class helper and custom theme file
docs/                Documentation site, with demos in docs/examples/
scripts/             Registry and static page generation
skills/idiom-ui/     Instructions for AI agents
tests/               Unit and browser tests
```

<details>
<summary><b>Deploy to Cloudflare Workers</b></summary>

<br>

The docs and JSON registry run on one static-assets Worker. Its name comes from `package.json`.

**Automatic.** [GitHub Actions](.github/workflows/ci.yml) publishes the tested `dist/` directory to
[idiom.buddhsen.com](https://idiom.buddhsen.com) after the checks pass on `main`. It skips superseded commits. Pull requests
and forks only run the checks.

**Manual.** Use Node.js 22.24 or later, which the Cloudflare CLI needs.

```bash
pnpm dlx cf@1.1.0 auth login
pnpm run deploy --dry-run
pnpm run deploy
```

**Credentials.** The `production` GitHub environment allows deployments from `main` and holds `CLOUDFLARE_ACCOUNT_ID` and
`CLOUDFLARE_API_TOKEN`. To rotate the token:

1. Give its replacement Workers Scripts write access on the target account.
2. Update the environment secret and verify the next deployment.
3. Revoke the previous token.

**Domain.** The production Worker, `idiom-ui`, serves the site through a Workers Custom Domain. Cloudflare manages the
hostname separately from the build.

**Forks.** Choose an unused Worker name in your account before you deploy. Attach your own hostname under
**Settings → Domains & Routes** in the Workers dashboard.

</details>

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) and the [Code of Conduct](CODE_OF_CONDUCT.md). In short: design it yourself, give it
an interaction that explains something, and test it in both themes and with a keyboard.

## License and independence

- **Code:** [MIT](LICENSE).
- **Theme presets:** bundled data retains the [tweakcn Apache 2.0 notice](public/tweakcn-license.txt).
- **DM Sans:** [SIL Open Font License](public/dm-sans-license.txt).
- **Dependencies:** [third-party notices](https://idiom.buddhsen.com/third-party-licenses.md) ship with the build.

Idiom is an independent project. Neither Cloudflare nor Vercel sponsors or endorses it. Older Cloudflare and Vercel
documentation links redirect to Idiom. The retired collections and `/r/kit.json` are no longer published. Use
`/r/id/kit.json` for the Idiom kit.
