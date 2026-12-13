import { type ChangeEvent, useContext, useLayoutEffect, useRef, useState } from "react";
import { type Appearance, Scope, type Site } from "../registry/lib/kit";
import { ProjectSettings } from "../registry/project-settings";
import template from "../registry/ui.tsx?raw";
import { collections, useDocs } from "./collection";
import { imported, type ThemeChoice, ThemeContext } from "./custom-theme";
import { kits } from "./kits";
import { Outline, PageTitle, useCopy } from "./navigation";
import { Snippet } from "./pages";
import { parseTheme } from "./theme-import";

type Palette = NonNullable<Appearance["light"]>;
type Changes = Appearance & { colorsOnly?: boolean };

function appearance(base: ThemeChoice | null, changes: Changes): Appearance {
  const { colorsOnly, light, dark, ...finish } = changes;
  function palette(values: Palette, overrides?: Palette) {
    const result = { ...values, ...overrides };
    if (colorsOnly) {
      delete result.radius;
      delete result.shadow;
      delete result["shadow-sm"];
      delete result["font-sans"];
    }
    return result;
  }
  return {
    light: palette(base?.light ?? {}, light),
    dark: palette({ ...base?.light, ...base?.dark }, dark),
    ...finish,
  };
}

const swatches = [
  ["primary", "Primary", "primary"],
  ["primary-foreground", "On primary", "on-primary"],
  ["background", "Background", "background"],
  ["card", "Card", "surface"],
  ["foreground", "Text", "fg"],
  ["border", "Border", "line"],
] as const;

// Native pickers require sRGB hex, even when the current token uses OKLCH.
function ColorInput({
  id,
  label,
  onChange,
}: {
  id: string;
  label: string;
  onChange: (value: string) => void;
}) {
  const input = useRef<HTMLInputElement>(null);
  useLayoutEffect(() => {
    const field = input.current;
    if (!field?.parentElement) return;
    const context = document.createElement("canvas").getContext("2d");
    if (!context) return;
    context.fillStyle = getComputedStyle(field.parentElement).backgroundColor;
    context.fillRect(0, 0, 1, 1);
    const rgb = context.getImageData(0, 0, 1, 1).data.slice(0, 3);
    field.value = `#${Array.from(rgb, (channel) => channel.toString(16).padStart(2, "0")).join("")}`;
  });
  return (
    <input
      id={id}
      ref={input}
      type="color"
      aria-label={label}
      onChange={(event) => onChange(event.target.value)}
    />
  );
}

const usage = `import { Theme } from "@/components/idiom/ui";
import { ProjectSettings } from "@/components/idiom/project-settings";

export function Settings({ dark = false }) {
  return (
    <Theme dark={dark}>
      <ProjectSettings initial={{ name: "Atlas" }} />
    </Theme>
  );
}`;

export default function Playground() {
  const { collection, href } = useDocs();
  const { active, current, dark, apply } = useContext(ThemeContext);
  const site = collection.slug as Site;
  const [changes, setChanges] = useState<Changes>({ colorsOnly: true });
  const [error, setError] = useState("");
  const { feedback, copy } = useCopy();
  const theme = appearance(current, changes);
  const mode = dark ? "dark" : "light";
  const config = template
    .replace("./cf/index", `./${site}/index`)
    .replace(
      "const theme: Appearance = {};",
      () => `const theme: Appearance = ${JSON.stringify(appearance(active, changes), null, 2)};`,
    );
  function update(patch: Changes) {
    setChanges((prev) => ({ ...prev, ...patch }));
  }
  function tint(key: keyof Palette, value: string) {
    const next = { ...changes[mode], [key]: value };
    if (key === "foreground") {
      next["card-foreground"] = value;
      next["popover-foreground"] = value;
    }
    if (key === "card") next.popover = value;
    update({ [mode]: next });
  }
  async function upload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    event.target.value = "";
    try {
      if (file.size > 100000) throw new Error("Choose a CSS or JSON file smaller than 100 KB.");
      apply(imported(parseTheme(await file.text())));
      setError("");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not import this file.");
    }
  }
  function download() {
    const url = URL.createObjectURL(new Blob([config], { type: "text/plain" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "ui.tsx";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  return (
    <>
      <Outline slug="playground" />
      <section className="page studio">
        <PageTitle title="Playground" />
        <p>Try one project in three designs. Keep your colors as you switch.</p>
        <div className="studio-frame" data-section="Design" id="design">
          <div className="studio-bar">
            <nav aria-label="Preview design">
              {collections.map((c) => (
                <a
                  key={c.slug}
                  href={href("playground", c.slug)}
                  aria-current={site === c.slug ? "page" : undefined}
                >
                  {c.title}
                </a>
              ))}
            </nav>
            <button
              type="button"
              popoverTarget="theme-picker"
              aria-label={`Choose palette, ${current?.name ?? "Default"}`}
            >
              <span style={{ backgroundColor: theme[mode]?.primary ?? `var(--${site}-primary)` }} />
              {current?.name ?? "Default"} <span aria-hidden="true">▾</span>
            </button>
          </div>
          <Scope
            theme={theme}
            site={site}
            dark={dark}
            className="studio-stage"
            style={{ backgroundColor: `var(--${site}-background)` }}
          >
            <ProjectSettings controls={kits[site]} />
          </Scope>
          <div className="studio-tools">
            <div className="studio-row">
              <strong>{dark ? "Dark" : "Light"} colors</strong>
              <label className="studio-file">
                Import CSS or JSON
                <input type="file" accept=".css,.json" onChange={upload} />
              </label>
              <button
                type="button"
                onClick={() => {
                  setChanges({ colorsOnly: true });
                  setError("");
                }}
              >
                Reset edits
              </button>
            </div>
            {error && <p role="alert">{error}</p>}
            <Scope site={site} theme={theme} dark={dark} className="studio-swatches">
              {swatches.map(([key, label, token]) => (
                <label key={key} htmlFor={`swatch-${key}`}>
                  <span style={{ backgroundColor: `var(--${site}-${token})` }}>
                    <ColorInput
                      id={`swatch-${key}`}
                      label={label}
                      onChange={(value) => tint(key, value)}
                    />
                  </span>
                  {label}
                </label>
              ))}
            </Scope>
            <div className="studio-options">
              <label>
                Texture
                <select
                  value={changes.texture ?? "plain"}
                  onChange={(e) => update({ texture: e.target.value as Appearance["texture"] })}
                >
                  <option value="plain">Plain</option>
                  <option value="sheen">Sheen</option>
                  <option value="linen">Linen</option>
                </select>
              </label>
              <label>
                Corners
                <select
                  value={changes.radius ?? ""}
                  onChange={(e) => update({ radius: e.target.value || undefined })}
                >
                  <option value="">Original</option>
                  {[0, 4, 8, 12, 16, 20].map((n) => (
                    <option key={n} value={`${n}px`}>
                      {n}px
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Font
                <select
                  value={changes.font ?? ""}
                  onChange={(e) => update({ font: e.target.value || undefined })}
                >
                  <option value="">Original</option>
                  <option value="system-ui, sans-serif">System</option>
                  <option value="Georgia, serif">Serif</option>
                  <option value="ui-monospace, monospace">Mono</option>
                </select>
              </label>
              <label>
                Shadow
                <select
                  value={changes.shadow ?? ""}
                  onChange={(e) => update({ shadow: e.target.value || undefined })}
                >
                  <option value="">Original</option>
                  <option value="none">None</option>
                  <option value="0 3px 12px #0002">Soft</option>
                  <option value="0 10px 24px #0003">Deep</option>
                </select>
              </label>
            </div>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={!!changes.colorsOnly}
                onChange={(e) => update({ colorsOnly: e.target.checked })}
              />
              Use only colors from the theme
            </label>
          </div>
        </div>
        <h2 id="install" data-section="">
          Use in your app
        </h2>
        <p>
          Install all 12 shared controls in the three designs once. For a single component, use its
          own installation command instead.
        </p>
        <Snippet text={`npx shadcn add ${location.origin}/r/kit.json`} />
        <p>
          Replace <code>components/idiom/ui.tsx</code> with your configuration. Edit the design
          import to switch all 12 controls between <code>cf</code>, <code>vc</code> and{" "}
          <code>id</code>.
        </p>
        <Snippet text={`import * as design from "./${site}/index";`} />
        <div className="studio-export">
          <button type="button" onClick={download}>
            Download ui.tsx
          </button>
          <button type="button" onClick={() => copy(config)}>
            Copy ui.tsx
          </button>
          <span role="status">{feedback}</span>
        </div>
        <details>
          <summary>View ui.tsx</summary>
          <Snippet text={config} />
        </details>
        <h2 id="usage" data-section="">
          Usage
        </h2>
        <p>
          Wrap your controls in <code>Theme</code>. Pass your app’s dark mode state to style this
          region and its menus and dialogs. The rest of the page keeps its own styles.
        </p>
        <Snippet text={usage} />
        <p>
          The kit includes this form in <code>project-settings.tsx</code>. The demo keeps changes in
          memory. Pass <code>onSave</code> from a client component to store them in your app.
        </p>
      </section>
    </>
  );
}
