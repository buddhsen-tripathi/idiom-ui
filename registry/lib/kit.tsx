"use client";
import type { ComponentPropsWithoutRef, CSSProperties } from "react";
import { ScopeContext } from "./scope";

export type Site = "cf" | "id" | "vc";

const tokens = {
  background: ["background", "field"],
  foreground: ["fg"],
  card: ["surface"],
  "card-foreground": ["card-fg"],
  popover: ["popover"],
  "popover-foreground": ["popover-fg"],
  primary: ["primary", "link"],
  "primary-foreground": ["on-primary", "thumb-checked"],
  secondary: ["secondary"],
  "secondary-foreground": ["secondary-fg"],
  muted: ["subtle"],
  "muted-foreground": ["muted"],
  accent: ["highlight", "info-bg"],
  "accent-foreground": ["info-fg"],
  destructive: ["danger"],
  "destructive-foreground": ["on-solid"],
  border: ["line"],
  input: ["control"],
  ring: ["focus"],
  "chart-1": ["series"],
  "font-sans": ["font"],
  radius: ["radius"],
  shadow: ["shadow"],
} as const;
type Palette = Partial<Record<keyof typeof tokens | "shadow-sm", string>>;
const textures = {
  plain: "none",
  sheen:
    "linear-gradient(120deg, color-mix(in srgb, currentColor 9%, transparent), transparent 65%)",
  linen:
    "repeating-linear-gradient(115deg, color-mix(in srgb, currentColor 4%, transparent) 0 1px, transparent 1px 4px)",
};
export type Appearance = {
  light?: Palette;
  dark?: Palette;
  texture?: keyof typeof textures;
  radius?: string;
  font?: string;
  shadow?: string;
};

function variables(site: Site, theme: Appearance, dark: boolean) {
  const palette = (dark ? (theme.dark ?? theme.light) : theme.light) ?? {};
  const values: Record<string, string> = {};
  const set = (name: string, value?: string) => {
    if (value) values[`--${site}-${name}`] = value;
  };
  for (const [key, names] of Object.entries(tokens)) {
    for (const name of names) set(name, palette[key as keyof Palette]);
  }
  if (palette.primary) {
    set(
      "primary-hover",
      `color-mix(in oklab, var(--${site}-primary) 90%, var(--${site}-on-primary))`,
    );
    set("focus", palette.ring ?? palette.primary);
    set("series", palette["chart-1"] ?? palette.primary);
  }
  if (palette.destructive) {
    set("danger-hover", `color-mix(in oklab, var(--${site}-danger) 90%, var(--${site}-on-solid))`);
    set("danger-bg", `color-mix(in oklab, var(--${site}-danger) 12%, var(--${site}-background))`);
  }
  set("control", palette.input ?? palette.border);
  set("radius", theme.radius);
  set("font", theme.font);
  set("shadow", theme.shadow ?? palette.shadow ?? palette["shadow-sm"]);
  set("texture", textures[theme.texture ?? "plain"]);
  return values as CSSProperties;
}

export type ThemeProps = ComponentPropsWithoutRef<"div"> & { dark?: boolean };
export function Scope({
  site,
  theme,
  dark = false,
  style,
  ...props
}: ThemeProps & { site: Site; theme: Appearance }) {
  const scope = {
    "data-theme": dark ? ("dark" as const) : ("light" as const),
    "data-idiom": site,
    style: { ...variables(site, theme, dark), colorScheme: dark ? "dark" : "light" },
  };
  return (
    <ScopeContext.Provider value={scope}>
      <div
        {...props}
        {...scope}
        style={{
          ...scope.style,
          color: `var(--${site}-fg)`,
          fontFamily: `var(--${site}-font)`,
          ...style,
        }}
      />
    </ScopeContext.Provider>
  );
}
