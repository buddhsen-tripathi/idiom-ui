# Idiom UI

Animated components for React and React Native apps, plus animated SVG icons for React.

[Browse components](https://idiom.buddhsen.com/id/overview) · [Browse icons](https://idiom.buddhsen.com/id/icons) · [Playground](https://idiom.buddhsen.com/id/playground) · [Installation](https://idiom.buddhsen.com/id/installation)

Copy the TypeScript source or install individual items with the shadcn CLI. The files live in your project. You can edit them directly, with no Idiom runtime or shadcn/ui dependency.

| Library                   | Requirements                 | Try it                                                                                                                                                                                         |
| ------------------------- | ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 31 React components       | React 19 and Tailwind CSS v4 | [Activity heatmap](https://idiom.buddhsen.com/id/activity-heatmap), [Particle chart](https://idiom.buddhsen.com/id/particle-chart), [Parallel run](https://idiom.buddhsen.com/id/parallel-run) |
| 3 React Native components | React Native or Expo         | [Postcard deck](https://idiom.buddhsen.com/id/postcard-deck), [Week agenda](https://idiom.buddhsen.com/id/week-agenda), [Run badge](https://idiom.buddhsen.com/id/run-badge)                   |
| 150 SVG icons             | React 19 in a browser        | [Menu](https://idiom.buddhsen.com/id/icons/menu), [Bell](https://idiom.buddhsen.com/id/icons/bell), [Download](https://idiom.buddhsen.com/id/icons/download)                                   |

## Start with one component

In a React TypeScript project with Tailwind CSS v4, use your existing `components.json` or adapt the [example configuration](docs/components.json) to your aliases. Install the activity heatmap and its dependencies with one command.

```sh
npx shadcn add https://idiom.buddhsen.com/r/id/activity-heatmap.json
```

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

For a **manual install**, open the component’s **Source** tab, run the dependency command and copy each file to the path shown. Keep the folder structure under your components directory so relative imports resolve. Make sure Tailwind scans that directory.

Choose **Copy example** to get the demo’s data and interactions. Some files export both a basic control and the animated example shown in the gallery.

| Install path                                          | Featured export  | Shared control |
| ----------------------------------------------------- | ---------------- | -------------- |
| [id/switch](https://idiom.buddhsen.com/id/switch)     | `DayNightSwitch` | `Switch`       |
| [id/input](https://idiom.buddhsen.com/id/input)       | `PixelAvatar`    | `Input`        |
| [id/badge](https://idiom.buddhsen.com/id/badge)       | `EventStream`    | `Badge`        |
| [id/radio](https://idiom.buddhsen.com/id/radio)       | `LayoutSelector` | `Radio`        |
| [id/checkbox](https://idiom.buddhsen.com/id/checkbox) | `DocumentFolder` | `Checkbox`     |

## Animated icons

[Open the gallery](https://idiom.buddhsen.com/id/icons/bell) to adjust the size, stroke, color and fill. **Copy example** includes your settings. Install the icon with the CLI or copy the drawing and `internal/motion-icon.tsx` from **Source**. All icons share that helper and use the browser’s Web Animations API. They need no stylesheet or animation package.

```sh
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

Icons inherit the text color and default to `variant="outline"` with a `1.5` stroke width. In `duotone` mode the fill uses the same color at 20% opacity unless you set `secondaryColor` and `secondaryOpacity` (0–1).

The icon listens to its enclosing button or link. Label the control as in the example above. For a standalone icon that conveys information, set `aria-label` on the SVG. All modes respect the user’s reduced motion preference.

| `motion`           | When the animation plays            |
| ------------------ | ----------------------------------- |
| `"auto"` (default) | Hover, keyboard focus or activation |
| `"hover"`          | Hover or keyboard focus             |
| `"click"`          | Click, tap or keyboard activation   |
| `"off"`            | Never                               |

## React Native

The [mobile gallery](https://idiom.buddhsen.com/id/overview/react-native) previews the native components through React Native Web. In your app they use React Native’s built-in controls and Animated API.

In an Expo or React Native TypeScript app, open **Source** and copy the component and `internal/native.ts` into the indicated folders. Use **Copy example** to try the interaction, adjusting the `@/` imports to match your app. With the shadcn CLI already configured, you can also install the same two files directly.

```sh
npx shadcn add https://idiom.buddhsen.com/r/id/postcard-deck.json
```

Native components follow system appearance and reduced motion. Use the `colors` prop for palette overrides and `style` for the root view. They require no Tailwind setup or additional packages.

## Customize the controls

Try the [playground](https://idiom.buddhsen.com/id/playground) to preview and export a theme. Choose a palette, import CSS or JSON, and adjust colors, texture, corners, font and shadow. **Use only colors** preserves the default typography, corners and shadows.

Install the 12 controls used in the playground and its example form.

```sh
npx shadcn add https://idiom.buddhsen.com/r/id/kit.json
```

Download `ui.tsx` from the playground and replace `components/idiom/ui.tsx` with it. Pass your app’s dark mode setting to `Theme` to scope the palette to its children and their menus and dialogs.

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

The [settings form](registry/project-settings.tsx) keeps edits in memory. Pass an `onSave` callback from a client component to persist changes. Examples use fictional data. Masking an example key only changes its display. Keep real credentials on your server.

The [theme browser](https://idiom.buddhsen.com/id/theming) includes original palettes and community presets. Check contrast in both modes and load any custom fonts in your app.

For individual installs, follow the [theme guide](https://idiom.buddhsen.com/id/theming/use-your-theme) to connect your existing theme variables through `lib/custom.css`. Optional [semantic utilities](https://idiom.buddhsen.com/id/theming/semantic-utilities) map Tailwind classes such as `bg-primary` and `text-muted-foreground` to Idiom tokens.

## Use with an AI agent

[Copy instructions for chat](https://idiom.buddhsen.com/id/installation/ai-skill) or [download SKILL.md](https://idiom.buddhsen.com/SKILL.md). Paste the instructions into a conversation or your project’s custom instructions, then describe the UI you want.

> Add Idiom’s activity heatmap to our dashboard. Start in Terrain view, use our palette and show the source breakdown for a selected day.

For agents that support [Skills CLI](https://github.com/vercel-labs/skills), install the [Idiom skill](skills/idiom-ui/SKILL.md) from the repository.

```sh
npx skills add buddhsen-tripathi/idiom-ui --skill idiom-ui
```

### Read the documentation without a browser

Start with the [documentation index](https://idiom.buddhsen.com/llms.txt) or the [JSON catalog](https://idiom.buddhsen.com/catalog.json). Each catalog entry points to the HTML page and its Markdown version. Installable items also list the platform, exported symbol and registry URL.

Append `.md` to a page URL to fetch just that reference, including its install command, example and props.

```sh
curl -fsSL https://idiom.buddhsen.com/id/activity-heatmap.md
curl -fsSL https://idiom.buddhsen.com/id/icons/bell.md
```

Use [llms-full.txt](https://idiom.buddhsen.com/llms-full.txt) for a single snapshot of all guides and references.

## Run locally

Use Node.js 22.18 or later and pnpm 10.30.1. Node.js 22.24 also supports the Cloudflare CLI used for deployment. Run these commands from the repository root.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open the URL printed by Vite, normally [localhost:5173](http://localhost:5173). The docs generate install links from the current origin, so local previews use your local registry. For the generated HTML, Markdown and machine-readable indexes, run `pnpm build` followed by `pnpm preview`.

| Command                                    | Purpose                                                                     |
| ------------------------------------------ | --------------------------------------------------------------------------- |
| `pnpm registry:update`                     | Refresh the tracked manifest after adding components, icons or dependencies |
| `pnpm registry`                            | Validate the manifest and generate install files under `public/r/`          |
| `pnpm lint`, `pnpm typecheck`, `pnpm test` | Check formatting, TypeScript, behavior and accessibility                    |
| `pnpm build`                               | Generate HTML, Markdown, social images, the sitemap and registry in `dist/` |
| `pnpm preview`                             | Serve the production build locally                                          |
| `pnpm test:e2e`                            | Test the production build in Chromium                                       |

Before your first browser run, install Chromium with `pnpm exec playwright install --only-shell chromium`. Run `pnpm build` before `pnpm test:e2e`.

## Deploy to Cloudflare Workers

The docs and JSON registry run on one static-assets Worker. Its name comes from `package.json`.

In this repository, [GitHub Actions](.github/workflows/ci.yml) publishes the tested `dist/` directory to [idiom.buddhsen.com](https://idiom.buddhsen.com) after the checks pass on `main`. The deployment skips superseded commits. Pull requests and forks only run the checks.

The `production` GitHub environment allows deployments from `main` and holds `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN`. To rotate the token, give its replacement Workers Scripts write access on the target account, update the environment secret, verify the next deployment, then revoke the previous token.

For a manual deployment, sign in with `pnpm dlx cf@1.1.0 auth login`, preview with `pnpm run deploy --dry-run`, then publish with `pnpm run deploy`. If you deploy a fork, choose an unused Worker name in your account first.

The production Worker, `idiom-ui`, serves [idiom.buddhsen.com](https://idiom.buddhsen.com) through a Workers Custom Domain. Cloudflare manages the hostname separately from the build. For a fork, attach your own hostname under **Settings → Domains & Routes** in the Workers dashboard.

## Contributing and licensing

Read [Contributing](CONTRIBUTING.md) and the [Code of Conduct](CODE_OF_CONDUCT.md). Idiom is an independent project. Older Cloudflare and Vercel documentation links redirect to Idiom. The retired collections and `/r/kit.json` are no longer published. Use `/r/id/kit.json` for the Idiom kit. Neither Cloudflare nor Vercel sponsors or endorses Idiom.

Original code is available under the [MIT License](LICENSE). Bundled theme data retains the [tweakcn Apache 2.0 notice](public/tweakcn-license.txt). DM Sans is distributed under the [SIL Open Font License](public/dm-sans-license.txt). The build includes [third-party dependency notices](https://idiom.buddhsen.com/third-party-licenses.md).
