import { type ComponentType, lazy } from "react";
import { type ComponentInfo, catalog } from "./catalog";

export type ComponentDoc = ComponentInfo & {
  Preview: ComponentType;
  usage: () => Promise<string>;
};

export function documentedProps(item: ComponentDoc): ComponentDoc["props"] {
  return [
    ...item.props.filter(([name]) => name !== "className"),
    item.group === "React Native"
      ? ["style", "StyleProp<ViewStyle>", "—"]
      : ["className", "string", "—"],
  ];
}

const previews = import.meta.glob<{ default: ComponentType }>("./examples/id/*.tsx");
const examples = import.meta.glob<string>("./examples/id/*.tsx", {
  query: "?raw",
  import: "default",
});

export const components = catalog.map((item): ComponentDoc => {
  const file = `./examples/id/${item.slug}.tsx`;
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
});

export const href = (page: string) => `/id/${page}`;
export const endpoint = (slug: string) => `/r/id/${slug}.json`;
export const install = (slug: string) => `npx shadcn add ${location.origin}${endpoint(slug)}`;
