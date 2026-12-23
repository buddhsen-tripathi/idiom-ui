import { type ComponentType, createContext, lazy, useContext, useState } from "react";
import sites from "../collections.json";
import { Badge } from "../registry/cf/badge";
import { Button } from "../registry/cf/button";
import { Card } from "../registry/cf/card";
import { Dialog, DialogClose } from "../registry/cf/dialog";
import { Input } from "../registry/cf/input";
import { Table } from "../registry/cf/table";
import showcase from "../registry/id/showcase.json";
import { catalog, originals, vercelOnly } from "./catalog";
import { Icon } from "./icon";

function Buttons() {
  const [saved, setSaved] = useState(false);
  return (
    <div className="cluster">
      <Button onClick={() => setSaved(true)} disabled={saved}>
        {saved && <Icon name="check" size={16} />}
        {saved ? "Saved" : "Save changes"}
      </Button>
      <Button variant="secondary" onClick={() => setSaved(false)}>
        {saved ? "Undo" : "Cancel"}
      </Button>
    </div>
  );
}

function DomainInput() {
  return (
    <label htmlFor="domain" className="domain">
      Domain name
      <span>
        <Icon name="globe" size={16} />
        <Input id="domain" className="pl-9" placeholder="example.com" />
      </span>
    </label>
  );
}

function Statuses() {
  return (
    <div className="cluster">
      <Badge dot variant="success">
        Active
      </Badge>
      <Badge dot variant="warning">
        Pending
      </Badge>
      <Badge dot variant="danger">
        Failed
      </Badge>
    </div>
  );
}

function Metric() {
  const line =
    "M0 37 5 36 10 35 15 36 19 30 21 36 29 35 34 36 40 34 42 13 44 36 47 29 49 35 57 34 64 36 69 35 73 28 76 36 83 35 87 3 89 35 93 36 96 34 104 36";
  return (
    <Card className="metric">
      <span>Total requests</span>
      <div>
        <strong>24,892</strong> <span className="trend">↗ 12.4%</span>
      </div>
      <svg aria-hidden="true" viewBox="0 0 104 40" preserveAspectRatio="none">
        <defs>
          <linearGradient id="fill" x2="0" y2="1">
            <stop stopColor="currentColor" stopOpacity=".22" />
            <stop offset="1" stopColor="currentColor" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0 5h104 M0 21h104 M0 37h104"
          stroke="var(--cf-line)"
          vectorEffect="non-scaling-stroke"
        />
        <path d={`${line}V40H0Z`} fill="url(#fill)" />
        <path
          d={line}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
          strokeLinejoin="round"
        />
      </svg>
    </Card>
  );
}

function ExampleDialog() {
  return (
    <Dialog
      trigger={
        <Button variant="secondary">
          <Icon name="dialog" size={16} />
          Open dialog
        </Button>
      }
      title="Enable caching?"
      description="Store a copy of your site at the edge to load pages faster."
      size="sm"
    >
      <div className="mt-6 flex justify-end gap-2">
        <DialogClose render={<Button variant="secondary">Cancel</Button>} />
        <DialogClose render={<Button>Enable caching</Button>} />
      </div>
    </Dialog>
  );
}

function Requests() {
  return (
    <div className="request-table">
      <Table aria-label="Recent requests">
        <thead>
          <tr>
            <th scope="col">Method</th>
            <th scope="col">Path</th>
            <th scope="col">Status</th>
          </tr>
        </thead>
        <tbody>
          {[
            ["GET", "/", "200"],
            ["POST", "/api", "201"],
          ].map(([method, path, status]) => (
            <tr key={path}>
              <td>
                <Badge variant="outline">{method}</Badge>
              </td>
              <td className="font-mono text-xs">{path}</td>
              <td>
                <Badge variant="outline">{status}</Badge>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
}

export type ComponentDoc = {
  slug: string;
  group?: string;
  title: string;
  summary: string;
  description: string;
  Preview: ComponentType;
  usage: string | (() => Promise<string>);
  props: [string, string, string][];
};

const components: ComponentDoc[] = [
  {
    slug: "button",
    title: "Button",
    summary: "Trigger an action or submit a form.",
    Preview: Buttons,
    description:
      "Trigger an action with a native button that supports keyboard activation and disabled states.",
    usage: '<Button type="submit">Save changes</Button>',
    props: [
      ["variant", "primary | secondary | danger", "primary"],
      ["size", "sm | md | lg", "md"],
      ["type", "button | submit | reset", "button"],
      ["disabled", "boolean", "false"],
    ],
  },
  {
    slug: "input",
    title: "Input",
    summary: "Enter a single line of text.",
    Preview: DomainInput,
    description:
      "Collect a single line of text. Add a visible label and use aria-describedby for help or error text.",
    usage: '<label>Domain name\n  <Input name="domain" placeholder="example.com" />\n</label>',
    props: [
      ["size", "sm | md | lg", "md"],
      ["type", "HTML input type", "text"],
      ["disabled", "boolean", "false"],
      ["aria-invalid", "boolean | string", "—"],
    ],
  },
  {
    slug: "badge",
    title: "Badge",
    summary: "Show a status or category.",
    Preview: Statuses,
    description: "Display a short status. Include text so the meaning stays clear without color.",
    usage: '<Badge variant="success" dot>Active</Badge>',
    props: [
      [
        "variant",
        "neutral | primary | secondary | success | warning | danger | error | info | outline | beta",
        "neutral",
      ],
      ["dot", "boolean", "false"],
      ["children", "ReactNode", "—"],
    ],
  },
  {
    slug: "card",
    title: "Card",
    summary: "Group related content and actions.",
    Preview: Metric,
    description:
      "Group related content in a bordered surface. Supply your own headings, links and controls.",
    usage: "<Card>\n  <h3>Total requests</h3>\n  <strong>24,892</strong>\n</Card>",
    props: [
      ["variant", "default | subtle", "default"],
      ["children", "ReactNode", "—"],
    ],
  },
  {
    slug: "dialog",
    title: "Dialog",
    summary: "Ask for input in a modal window.",
    Preview: ExampleDialog,
    description:
      "Open a labelled modal that keeps keyboard focus inside and returns it to the trigger on close. Use a button as the trigger.",
    usage:
      '<Dialog title="Enable caching?" trigger={<button type="button">Open</button>}>\n  <DialogClose>Cancel</DialogClose>\n</Dialog>',
    props: [
      ["trigger", "ReactElement", "Required"],
      ["title", "string", "Required"],
      ["description", "ReactNode", "—"],
      ["size", "sm | md", "md"],
      ["open", "boolean", "Uncontrolled"],
      ["defaultOpen", "boolean", "false"],
      ["onOpenChange", "(open, details) => void", "—"],
      ["children", "ReactNode", "—"],
    ],
  },
  {
    slug: "table",
    title: "Table",
    summary: "Compare data across rows and columns.",
    Preview: Requests,
    description:
      "Compare rows of data using native table markup. Provide a caption or an accessible name and scope each header.",
    usage: `<Table aria-label="Recent requests">
  <thead>
    <tr>
      <th scope="col">Method</th>
      <th scope="col">Path</th>
      <th scope="col">Status</th>
    </tr>
  </thead>
  <tbody>
    <tr><td>GET</td><td>/</td><td>200</td></tr>
  </tbody>
</Table>`,
    props: [
      ["density", "normal | compact", "normal"],
      ["children", "ReactNode", "—"],
    ],
  },
];

const previews = import.meta.glob<{ default: ComponentType }>("./examples/*/*.tsx");
const examples = import.meta.glob<string>("./examples/*/*.tsx", {
  query: "?raw",
  import: "default",
});

function example(
  site: keyof typeof sites,
  item: Omit<ComponentDoc, "Preview" | "usage">,
): ComponentDoc {
  const file = `./examples/${site}/${item.slug}.tsx`;
  const load = previews[file];
  const source = examples[file];
  if (!load || !source) throw new Error(`Missing example for ${item.slug}`);
  let usage: Promise<string> | undefined;
  return {
    ...item,
    Preview:
      item.group === "React Native"
        ? lazy(async () => {
            const [{ default: Demo }, { NativeColors }] = await Promise.all([
              load(),
              import("../registry/id/internal/native"),
            ]);
            return {
              default: () => (
                <NativeColors.Provider
                  value={{
                    surface: "var(--id-surface)",
                    ink: "var(--id-card-fg)",
                    muted: "var(--id-muted)",
                    line: "var(--id-line)",
                    soft: "var(--id-subtle)",
                    accent: "var(--id-info-fg)",
                    tint: "var(--id-info-bg)",
                    primary: "var(--id-primary)",
                    onPrimary: "var(--id-on-primary)",
                  }}
                >
                  <Demo />
                </NativeColors.Provider>
              ),
            };
          })
        : lazy(load),
    usage() {
      usage ??= source().then((text) =>
        text.replaceAll("../../../registry/", "@/components/idiom/").trim(),
      );
      return usage;
    },
  };
}

const cloudflare = {
  slug: "cf",
  ...sites.cf,
  components: [...components, ...catalog.map((item) => example("cf", item))],
};
const shared = [
  ...components,
  ...catalog.filter((item) =>
    ["switch", "tabs", "checkbox", "radio", "input-area", "dropdown"].includes(item.slug),
  ),
];
const vercel = {
  slug: "vc",
  ...sites.vc,
  components: [
    ...vercelOnly.map((item) => example("vc", item)),
    ...shared.map((item) => example("vc", { ...item, group: "Core" })),
  ],
};
const featured: Record<string, string> = showcase;
const motionControls: Record<
  string,
  {
    summary: string;
    description: string;
    props?: ComponentDoc["props"];
  }
> = {
  button: {
    summary: "Publish a release, cancel midway or undo.",
    description:
      "Set progress from 0 to 100 to fill the button as work completes. Keep the action and its current state in the label.",
    props: [["progress", "number (0–100)", "—"]],
  },
  input: {
    summary: "Type a team name to build its pixel mark.",
    description:
      "A name generates the same mirrored pixel pattern every time. Pass a new name to animate the changed pixels. The file also exports Input.",
    props: [["name", "string", "Required"]],
  },
  badge: {
    summary: "Pause the stream to flatten its waveform.",
    description:
      "Pass signal levels between 0 and 1. Pausing flattens the waveform in sequence. The file also exports Badge.",
    props: [
      ["samples", "readonly number[] (up to 100)", "Required"],
      ["paused", "boolean", "Required"],
      ["onPausedChange", "(paused: boolean) => void", "Required"],
      ["label", "string", "Event stream"],
    ],
  },
  card: {
    summary: "Turn the card over for a usage breakdown.",
    description:
      "Set reverse to supply a second face and flipped to choose which face is interactive. Keep the flip control outside the card so it retains focus.",
    props: [
      ["reverse", "ReactNode", "—"],
      ["flipped", "boolean", "false"],
    ],
  },
  dialog: {
    summary: "Publish a draft from a folding dialog.",
    description:
      "The dialog tilts into view above the draft. Press Escape to dismiss it and return focus to the trigger.",
  },
  table: {
    summary: "Resample the data and watch regions change rank.",
    description:
      "Reorder rows with stable React keys to move them between positions. Resample generates simulated readings. The example sorts by latency and reports the direction with aria-sort.",
  },
  switch: {
    summary: "Slide from sunlight to moonlight.",
    description:
      "Toggle the mountain landscape with a click or Space. Connect checked and onChange to your theme preference. The file also exports the compact Switch.",
    props: [
      ["checked", "boolean", "Uncontrolled"],
      ["defaultChecked", "boolean", "false"],
      ["onChange", "ChangeEventHandler", "—"],
      ["label", "ReactNode", "—"],
      ["disabled", "boolean", "false"],
    ],
  },
  checkbox: {
    summary: "Pack selected files into a folder.",
    description:
      "A check draws across the box as each document slides into the folder. Pass unique file names to track the selection. The file also exports Checkbox.",
    props: [
      ["files", "readonly string[]", "Required"],
      ["value", "readonly string[]", "Required"],
      ["onValueChange", "(selected: string[]) => void", "Required"],
      ["label", "string", "Export documents"],
      ["disabled", "boolean", "false"],
    ],
  },
  radio: {
    summary: "Rearrange the same tiles into three layouts.",
    description:
      "Use the arrow keys to move between layouts. The same six tiles move between board, grid and list positions. The file also exports Radio.",
    props: [
      ["value", "Board | Grid | List", "Required"],
      ["onValueChange", "(layout: Layout) => void", "Required"],
      ["disabled", "boolean", "false"],
    ],
  },
  tabs: {
    summary: "Switch time scales and compare activity.",
    description:
      "The indicator tracks the active tab. Scrub the bars or focus the chart and use the arrow keys to inspect an interval.",
  },
  "input-area": {
    summary: "Write a team update and seal it in an envelope.",
    description:
      "Set showCount and maxLength to display the remaining characters and a ring that fills as you type.",
    props: [["showCount", "boolean", "false"]],
  },
};
const idiom = {
  slug: "id",
  ...sites.id,
  components: [
    ...originals.map((item) => example("id", item)),
    ...shared
      .filter((item) => item.slug !== "dropdown")
      .map((item) => {
        const motion = motionControls[item.slug];
        return example("id", {
          ...item,
          ...motion,
          title: featured[item.slug] ?? item.title,
          props: [...(featured[item.slug] ? [] : item.props), ...(motion?.props ?? [])],
          group: "Building blocks",
        });
      }),
  ],
};
export const collections = [idiom, cloudflare, vercel] as const;
export const CollectionContext = createContext(idiom);

export function useDocs() {
  const collection = useContext(CollectionContext);
  const href = (page: string, slug = collection.slug) => {
    const root = page === "playground" || page === "icons" ? "id" : slug;
    return `/${root}/${page}`;
  };
  const endpoint = (slug: string) => `/r/${collection.slug}/${slug}.json`;
  const install = (slug: string) => `npx shadcn add ${location.origin}${endpoint(slug)}`;
  return { collection, components: collection.components, href, endpoint, install };
}
