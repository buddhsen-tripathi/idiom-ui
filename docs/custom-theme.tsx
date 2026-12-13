import { createContext, type ReactNode, useContext, useLayoutEffect, useState } from "react";
import { Button as CfButton } from "../registry/cf/button";
import { Card as CfCard } from "../registry/cf/card";
import { InlineEdit } from "../registry/id/inline-edit";
import bridge from "../registry/lib/custom.css?raw";
import { Button as VcButton } from "../registry/vc/button";
import { Card as VcCard } from "../registry/vc/card";
import { useDocs } from "./collection";
import { featured } from "./featured";
import { Icon } from "./icon";
import { type CustomTheme, parseTheme, themeCSS } from "./theme-import";
import presets from "./theme-presets.json";

const storageKey = "idiom-custom-theme";
const presetKey = "idiom-theme-preset";
export type ThemeChoice = CustomTheme & { id: string; name: string; original?: string };
// Dark exports inherit unchanged light tokens. The presets use the same small and default shadow.
const aliases: Record<string, string> = {
  claude: "Terracotta",
  twitter: "Sky",
  supabase: "Emerald",
  vercel: "Monochrome",
  "t3-chat": "Rosewood",
  "doom-64": "Ember",
};
export const themes: ThemeChoice[] = [
  ...featured,
  ...presets.map(({ light, dark, id, name }) => ({
    id,
    name: aliases[id] ?? name,
    original: name,
    light: { ...light, shadow: light["shadow-sm"] },
    dark: { ...light, ...dark, shadow: dark["shadow-sm"] ?? light["shadow-sm"] },
  })),
];
export const ThemeContext = createContext<{
  active: ThemeChoice | null;
  current: ThemeChoice | null;
  custom: ThemeChoice | null;
  dark: boolean;
  apply: (theme: ThemeChoice | null) => void;
  preview: (theme: ThemeChoice | null) => void;
}>({ active: null, current: null, custom: null, dark: false, apply: () => {}, preview: () => {} });

export function imported(theme: CustomTheme): ThemeChoice {
  return { ...theme, id: "custom", name: "Custom" };
}

function savedTheme() {
  try {
    const text = localStorage.getItem(storageKey);
    const custom = text ? imported(parseTheme(text)) : null;
    const preset = localStorage.getItem(presetKey);
    return { active: themes.find((theme) => theme.id === preset) ?? custom, custom };
  } catch {
    return { active: null, current: null, custom: null };
  }
}

export function PreviewTheme({
  dark,
  scoped,
  children,
}: {
  dark: boolean;
  scoped: boolean;
  children: ReactNode;
}) {
  const [{ active, custom }, setSelection] = useState(savedTheme);
  const [temporary, preview] = useState<ThemeChoice | null>(null);
  const current = temporary ?? active;
  function apply(theme: ThemeChoice | null) {
    preview(null);
    const preset = theme && theme.id !== "custom";
    setSelection({ active: theme, custom: preset ? custom : theme });
    try {
      if (preset) localStorage.setItem(presetKey, theme.id);
      else {
        localStorage.removeItem(presetKey);
        if (theme) localStorage.setItem(storageKey, themeCSS(theme));
        else localStorage.removeItem(storageKey);
      }
    } catch {
      // The preview also works without browser storage.
    }
  }
  useLayoutEffect(() => {
    if (scoped || !current) return;
    const style = document.documentElement.style;
    const values = dark ? { ...current.light, ...current.dark } : current.light;
    for (const [name, value] of Object.entries(values)) style.setProperty(`--${name}`, value);
    return () => {
      for (const name of Object.keys(values)) style.removeProperty(`--${name}`);
    };
  }, [current, dark, scoped]);
  return (
    <ThemeContext.Provider value={{ active, current, custom, dark, apply, preview }}>
      {!scoped && current && <style>{bridge}</style>}
      {children}
    </ThemeContext.Provider>
  );
}

const sample = `:root {
  --primary: #6d28d9;
  --primary-foreground: #ffffff;
  --card: #faf7ff;
  --card-foreground: #271549;
  --border: #d9c7ff;
  --ring: #7c3aed;
  --radius: 0.875rem;
}

.dark {
  --primary: #c4b5fd;
  --primary-foreground: #21123d;
  --card: #221839;
  --card-foreground: #f3edff;
  --border: #574279;
  --ring: #a78bfa;
}`;

export function ThemeEditor() {
  const { active, custom, apply } = useContext(ThemeContext);
  const { collection, href } = useDocs();
  const [draft, setDraft] = useState(() => (custom ? themeCSS(custom) : ""));
  const [error, setError] = useState("");
  const [project, setProject] = useState("Studio workspace");
  const [saved, setSaved] = useState(false);
  const Button = collection.slug === "cf" ? CfButton : VcButton;
  const Card = collection.slug === "cf" ? CfCard : VcCard;

  function update(text: string) {
    setDraft(text);
    setError("");
  }
  function submit() {
    try {
      apply(imported(parseTheme(draft)));
      setError("");
    } catch (error) {
      setError(error instanceof Error ? error.message : "Check the theme format.");
    }
  }
  return (
    <div className="theme-editor">
      <div
        className="theme-demo"
        style={{ backgroundColor: `var(--${collection.slug}-background)` }}
      >
        {collection.slug === "id" ? (
          <InlineEdit label="Workspace name" value={project} onSave={setProject} />
        ) : (
          <Card className="flex w-full max-w-sm flex-wrap items-center justify-between gap-3">
            <div>
              <strong className="font-semibold">Project settings</strong>
              <div className="text-xs">
                {collection.title} · {active?.name ?? "Default theme"}
              </div>
            </div>
            <Button onClick={() => setSaved(!saved)}>{saved ? "Undo" : "Save changes"}</Button>
          </Card>
        )}
      </div>
      <details className="theme-entry">
        <summary>
          Import CSS or JSON <Icon name="next" size={14} />
        </summary>
        <div>
          <label htmlFor="theme-source">Theme CSS or JSON</label>
          <button type="button" onClick={() => update(sample)}>
            Load example
          </button>
        </div>
        <textarea
          id="theme-source"
          rows={5}
          value={draft}
          spellCheck={false}
          aria-invalid={!!error}
          aria-describedby={error ? "theme-error" : undefined}
          placeholder={":root {\n  --primary: #6d28d9;\n  --primary-foreground: white;\n}"}
          onChange={(event) => update(event.target.value)}
        />
        {error && (
          <p role="alert" id="theme-error">
            {error}
          </p>
        )}
        <div className="theme-actions">
          <button
            type="button"
            onClick={() => {
              update("");
              apply(null);
            }}
            disabled={!active && !draft}
          >
            Reset to default
          </button>
          <button type="button" onClick={submit} disabled={!draft.trim()}>
            Apply theme
          </button>
        </div>
      </details>
      <div role="status">
        {active && (
          <>
            <Icon name="check" size={15} /> Applied to all collections.{" "}
            <a href={href("overview")}>View components</a>
          </>
        )}
      </div>
    </div>
  );
}

export function useCustomCSS() {
  const { active } = useContext(ThemeContext);
  const path = '@import "../components/idiom/lib/custom.css";';
  return active ? `${path}\n\n${themeCSS(active)}` : path;
}
