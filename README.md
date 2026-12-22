# idiom

Animated React and React Native components for dashboards, developer tools and mobile apps. [Turn a calendar into a skyline](https://idiom.buddhsen.com/id/activity-heatmap), [trace parallel checks](https://idiom.buddhsen.com/id/parallel-run) or [seal a signed agreement](https://idiom.buddhsen.com/id/signature-card). Bring your own colors and take the TypeScript source into your app.

[Browse components](https://idiom.buddhsen.com/id/overview) · [Open the playground](https://idiom.buddhsen.com/id/playground) · [Installation guide](https://idiom.buddhsen.com/id/installation)

## Use with an AI agent

[Copy instructions for chat](https://idiom.buddhsen.com/id/installation/ai-skill) or [download SKILL.md](https://idiom.buddhsen.com/SKILL.md). Paste the instructions into a conversation or your project’s custom instructions, then describe the UI you want.

> Add Idiom’s activity heatmap to our dashboard. Start in Terrain view, use our palette and show the source breakdown for a selected day.

For agents that support [Skills CLI](https://github.com/vercel-labs/skills), install the [Idiom skill](skills/idiom-ui/SKILL.md) from the repository.

```sh
npx skills add buddhsen-tripathi/idiom-ui --skill idiom-ui
```

## React Native

[PostcardDeck](https://idiom.buddhsen.com/id/postcard-deck), [WeekAgenda](https://idiom.buddhsen.com/id/week-agenda) and [RunBadge](https://idiom.buddhsen.com/id/run-badge) use React Native’s built-in controls and Animated API. Try them in the [mobile gallery](https://idiom.buddhsen.com/id/overview/react-native). The docs use React Native Web for previews.

In an Expo or React Native TypeScript app, open **Source** and copy the component and `internal/native.ts` into the indicated folders. Use **Copy example** to try the interaction, adjusting the `@/` imports to match your app. With the shadcn CLI already configured, you can also install the same two files directly.

```sh
npx shadcn add https://idiom.buddhsen.com/r/id/postcard-deck.json
```

Native components follow system appearance and reduced motion. Use the `colors` prop for palette overrides and `style` for the root view. They require no Tailwind setup or additional packages.

## Start with one component

Use React 19, TypeScript and Tailwind CSS v4. The shadcn CLI copies source files into your project. There is no idiom runtime or dependency on shadcn/ui components.

Use **Copy example** to take the preview’s data and interactions into your app. Five installs include a featured animation alongside the shared control.

| Install path                                          | Featured export  | Shared control |
| ----------------------------------------------------- | ---------------- | -------------- |
| [id/switch](https://idiom.buddhsen.com/id/switch)     | `DayNightSwitch` | `Switch`       |
| [id/input](https://idiom.buddhsen.com/id/input)       | `PixelAvatar`    | `Input`        |
| [id/badge](https://idiom.buddhsen.com/id/badge)       | `EventStream`    | `Badge`        |
| [id/radio](https://idiom.buddhsen.com/id/radio)       | `LayoutSelector` | `Radio`        |
| [id/checkbox](https://idiom.buddhsen.com/id/checkbox) | `DocumentFolder` | `Checkbox`     |

Keep your existing `components.json`, or adapt the [example configuration](docs/components.json) to your app’s aliases. Run this in your app to add the activity heatmap.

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

To install manually, open **Source** on the component page and run the dependency command. Select each file and copy it to the path shown above the code. Replace `components/` with your components directory, preserve the `lib` and `internal` folders and ensure Tailwind scans those files. Each component imports its collection’s stylesheet.

## Switch designs with one import

Open the [playground](https://idiom.buddhsen.com/id/playground) and edit the project settings form. Switch collections to compare layout, controls and interactions without losing your draft. Pick a theme or import CSS or JSON. **Use only colors** keeps the original typography, corners and shadows. You can also adjust individual colors, texture, corners, font and shadow.

Install the optional kit once to get all three designs for 12 shared controls.

```sh
npx shadcn add https://idiom.buddhsen.com/r/kit.json
```

Download `ui.tsx` from the playground and replace `components/idiom/ui.tsx` with it. To change the design later, edit only the two-letter ID in that file’s import.

```ts
import * as design from "./vc/index";
```

Keep the same imports in your screens. Pass your app’s dark mode setting to `Theme`. It scopes the palette to its children and their menus and dialogs. No global CSS edits are required.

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

## Collections

| Collection                                                    | ID   | Examples                                                           |
| ------------------------------------------------------------- | ---- | ------------------------------------------------------------------ |
| [Idiom](https://idiom.buddhsen.com/id/overview)               | `id` | Particle charts, 3D activity maps, signing cards and parallel runs |
| [Cloudflare-inspired](https://idiom.buddhsen.com/cf/overview) | `cf` | Date pickers, command palette, traffic charts and resource lists   |
| [Vercel-inspired](https://idiom.buddhsen.com/vc/overview)     | `vc` | Deployment status filter, dialogs, tables and tabs                 |

The shared kit includes Badge, Button, Card, Checkbox, Dialog, Dropdown, Input, InputArea, Radio, Switch, Table and Tabs. Install collection-specific components separately. For example, the [filter builder](https://idiom.buddhsen.com/id/filter-builder) includes its dropdown dependency.

The [theme browser](https://idiom.buddhsen.com/id/theming) includes three original palettes and 42 community presets. A palette changes appearance across collections. A collection determines which implementation you use. Check contrast in both modes and load any custom fonts in your app.

For individual installs, follow the [theme guide](https://idiom.buddhsen.com/cf/theming/use-your-theme) to connect your existing theme variables through `lib/custom.css`. The optional [semantic utilities](https://idiom.buddhsen.com/cf/theming/semantic-utilities) map Tailwind classes such as `bg-primary` and `text-muted-foreground` to collection tokens.

## Run locally

Use Node.js 22.24 or 24.22 and pnpm 10.30.1. Run these commands from the repository root.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open the URL printed by Vite, normally [localhost:5173](http://localhost:5173). The docs generate install links from the current origin, so local previews use your local registry.

| Command                                    | Purpose                                                                       |
| ------------------------------------------ | ----------------------------------------------------------------------------- |
| `pnpm registry:update`                     | Refresh the tracked manifest after adding components or changing dependencies |
| `pnpm registry`                            | Validate the manifest and generate install files under `public/r/`            |
| `pnpm lint`, `pnpm typecheck`, `pnpm test` | Check formatting, TypeScript, behavior and accessibility                      |
| `pnpm build`                               | Build the docs and registry into `dist/`                                      |
| `pnpm preview`                             | Serve the production build locally                                            |
| `pnpm test:e2e`                            | Test the production build in Chromium                                         |

Before your first browser run, install Chromium with `pnpm exec playwright install --only-shell chromium`. Run `pnpm build` before `pnpm test:e2e`.

## Deploy to Cloudflare Workers

The docs and JSON registry run on one static-assets Worker. Its name comes from `package.json`.

In this repository, [GitHub Actions](.github/workflows/ci.yml) publishes the tested `dist/` directory to [idiom.buddhsen.com](https://idiom.buddhsen.com) after the checks pass on `main`. The deployment skips superseded commits. Pull requests and forks only run the checks.

The `production` GitHub environment allows deployments from `main` and holds `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN`. To rotate the token, give its replacement Workers Scripts write access on the target account, update the environment secret, verify the next deployment, then revoke the previous token.

For a manual deployment, sign in with `pnpm dlx cf@1.1.0 auth login`, preview with `pnpm run deploy --dry-run`, then publish with `pnpm run deploy`. If you deploy a fork, choose an unused Worker name in your account first.

The production Worker, `idiom-ui`, serves [idiom.buddhsen.com](https://idiom.buddhsen.com) through a Workers Custom Domain. Cloudflare manages the hostname separately from the build. For a fork, attach your own hostname under **Settings → Domains & Routes** in the Workers dashboard.

## Contributing and licensing

Read [Contributing](CONTRIBUTING.md) and the [Code of Conduct](CODE_OF_CONDUCT.md). idiom is an independent project. Cloudflare and Vercel are design references. Neither company sponsors or endorses this project.

Original code is available under the [MIT License](LICENSE). Bundled theme data retains the [tweakcn Apache 2.0 notice](public/tweakcn-license.txt). DM Sans is distributed under the [SIL Open Font License](public/dm-sans-license.txt). The build includes [third-party dependency notices](https://idiom.buddhsen.com/third-party-licenses.md).
