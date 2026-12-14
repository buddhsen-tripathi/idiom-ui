import {
  Fragment,
  type KeyboardEvent,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useDocs } from "./collection";
import { lowPrimaryContrast } from "./contrast";
import { DocsSelect } from "./controls";
import { type ThemeChoice, ThemeContext, themes, useCustomCSS } from "./custom-theme";
import { Icon } from "./icon";
import { useCopy } from "./navigation";

function ThemeTile({
  theme,
  choose,
  contrast,
}: {
  theme: ThemeChoice;
  choose: () => void;
  contrast?: string;
}) {
  const { dark, active, preview } = useContext(ThemeContext);
  const palette = dark ? { ...theme.light, ...theme.dark } : theme.light;
  return (
    <button
      type="button"
      className="theme-tile"
      title={theme.original ? `tweakcn · ${theme.original}` : theme.name}
      aria-pressed={active?.id === theme.id}
      aria-description={contrast && `Low primary button text contrast of ${contrast} in this mode.`}
      onClick={choose}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") preview(theme);
      }}
      onPointerLeave={() => preview(null)}
      onFocus={(e) => {
        if (e.target.matches(":focus-visible")) preview(theme);
      }}
      onBlur={() => preview(null)}
    >
      <span
        className="palette"
        aria-hidden="true"
        style={{ background: palette.background ?? "var(--faint)" }}
      >
        <span style={{ fontFamily: palette["font-sans"], color: palette.foreground }}>Aa</span>
        {["primary", "accent", "secondary", "border", "foreground"].map((key) => (
          <i key={key} style={{ backgroundColor: palette[key] ?? "var(--line)" }} />
        ))}
      </span>
      <span className="tile-name">
        <span>{theme.name}</span>
        {contrast && (
          <span
            aria-hidden="true"
            className="ml-auto text-[11px] tabular-nums text-(--quiet) whitespace-nowrap"
          >
            {contrast}
          </span>
        )}
        {active?.id === theme.id && <Icon name="check" size={14} />}
      </span>
    </button>
  );
}

export function ThemeBrowser({ close }: { close?: () => void }) {
  const { active, custom, apply, preview, dark } = useContext(ThemeContext);
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState(false);
  const choices = useMemo(() => (custom ? [custom, ...themes] : themes), [custom]);
  const warnings = useMemo(() => lowPrimaryContrast(choices, dark), [choices, dark]);
  const results = choices.filter((theme) =>
    [theme.name, theme.original].join(" ").toLowerCase().includes(query.toLowerCase().trim()),
  );
  const visible = close || expanded || query ? results : results.slice(0, 6);
  const group = (theme: ThemeChoice | undefined) =>
    !theme
      ? ""
      : theme.original
        ? "Community · tweakcn"
        : theme.id === "custom"
          ? "Imported"
          : "Featured · Idiom";
  const grid = useRef<HTMLFieldSetElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const inPicker = !!close;
  useEffect(() => {
    const field = input.current;
    if (
      inPicker &&
      window.matchMedia("(pointer: fine)").matches &&
      !field?.closest("[popover]")?.contains(document.activeElement)
    ) {
      field?.focus({ preventScroll: true });
    }
    return () => preview(null);
  }, [inPicker, preview]);

  function choose(theme: ThemeChoice | null) {
    apply(theme);
    close?.();
  }

  function move(event: KeyboardEvent<HTMLFieldSetElement>) {
    const buttons = Array.from(grid.current?.querySelectorAll("button") ?? []);
    const index = buttons.indexOf(event.target as HTMLButtonElement);
    const columns = getComputedStyle(event.currentTarget).gridTemplateColumns.split(" ").length;
    const step: Record<string, number> = {
      ArrowRight: 1,
      ArrowLeft: -1,
      ArrowUp: -columns,
      ArrowDown: columns,
    };
    const offset = step[event.key];
    if (!offset) return;
    event.preventDefault();
    if (index + offset < 0) input.current?.focus();
    else buttons[index + offset]?.focus();
  }
  return (
    <div className="theme-browser">
      <div className="theme-filter">
        <label>
          <Icon name="search" size={16} />
          <input
            type="search"
            placeholder="Find a theme…"
            aria-label="Search themes"
            ref={input}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              preview(null);
              if (grid.current) grid.current.scrollTop = 0;
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                grid.current?.querySelector("button")?.focus();
              }
              if (e.key === "Enter" && results[0]) choose(results[0]);
            }}
          />
        </label>
        <button type="button" aria-pressed={!active} onClick={() => choose(null)}>
          {!active && <Icon name="check" size={14} />}Default
        </button>
      </div>
      <fieldset className="theme-grid" aria-label="Theme presets" ref={grid} onKeyDown={move}>
        {visible.map((theme, index) => (
          <Fragment key={theme.id}>
            {group(theme) !== group(visible[index - 1]) && (
              <span className="col-span-full text-xs font-medium text-(--quiet)">
                {group(theme)}
              </span>
            )}
            <ThemeTile theme={theme} contrast={warnings.get(theme)} choose={() => choose(theme)} />
          </Fragment>
        ))}
      </fieldset>
      {!results.length && <p role="status">No matching themes.</p>}
      {!close && !query && (
        <button
          type="button"
          className="show-themes"
          onClick={() => setExpanded(!expanded)}
          aria-expanded={expanded}
        >
          {expanded ? "Show fewer themes" : `Show all ${choices.length} themes`}
        </button>
      )}
    </div>
  );
}

export function ThemePicker({ mode, setMode }: { mode: string; setMode: (mode: string) => void }) {
  const { active, preview } = useContext(ThemeContext);
  const { collection, href } = useDocs();
  const { copy, feedback } = useCopy();
  const css = useCustomCSS();
  const panel = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        className="theme-link"
        popoverTarget="theme-picker"
        aria-label={`Browse themes, ${active?.name ?? "Default"} selected`}
        aria-expanded={open}
      >
        <span style={{ backgroundColor: `var(--${collection.slug}-primary)` }} />
        <span className="max-[730px]:sr-only">{active?.name ?? "Themes"}</span>
        <Icon name="down" size={12} />
      </button>
      <div
        className="theme-picker"
        popover="auto"
        ref={panel}
        id="theme-picker"
        role="dialog"
        aria-label="Component themes"
        onToggle={(event) => {
          setOpen(event.newState === "open");
          if (event.newState === "closed") preview(null);
        }}
      >
        <div className="theme-picker-title">
          <strong>Themes</strong>
          <span>{themes.length} presets</span>
          <button
            className="icon-button"
            type="button"
            popoverTarget="theme-picker"
            popoverTargetAction="hide"
            aria-label="Close themes"
          >
            <Icon name="close" size={16} />
          </button>
        </div>
        <p className="px-4 text-xs text-(--quiet)">
          Themes keep the {collection.title} components. Ratios flag primary button text contrast
          below 4.5:1 in this mode.
        </p>
        {open && <ThemeBrowser close={() => panel.current?.hidePopover()} />}
        <div className="theme-picker-footer">
          <DocsSelect
            compact
            label="Color mode"
            value={mode}
            onChange={setMode}
            items={[
              { value: "light", label: "Light" },
              { value: "dark", label: "Dark" },
              { value: "system", label: "System" },
            ]}
          />
          <a href={href("theming/custom-theme")} onClick={() => panel.current?.hidePopover()}>
            Theme settings <Icon name="next" size={13} />
          </a>
          {active && (
            <button type="button" onClick={() => copy(css)}>
              <Icon name="copy" size={14} />
              {feedback || "Copy CSS"}
            </button>
          )}
        </div>
      </div>
    </>
  );
}
