import { useEffect, useRef, useState } from "react";
import { ReplayIcon } from "../registry/id/icons/replay";
import { SearchIcon } from "../registry/id/icons/search";
import { useDocs } from "./collection";
import { iconBySlug, iconCatalog } from "./icon-catalog";
import { Outline, PageTitle } from "./navigation";
import { CopyExample, Snippet, Source } from "./pages";
import "./icons.css";

function ColorControl({
  label,
  color,
  fallback,
  onChange,
}: {
  label: string;
  color: string;
  fallback?: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="icon-ink">
      {label}
      <label>
        <span style={{ background: color || fallback || "currentColor" }} />
        <input
          type="color"
          aria-label={label === "Color" ? "Icon color" : "Fill color"}
          value={color || fallback || "#e5551b"}
          onChange={(event) => onChange(event.target.value)}
        />
        {color || (label === "Fill" ? "Match stroke" : "currentColor")}
      </label>
      {color && (
        <button
          type="button"
          aria-label={`Reset ${label.toLowerCase()}`}
          onClick={() => onChange("")}
        >
          Reset
        </button>
      )}
    </div>
  );
}

export default function Icons({ selected }: { selected?: string }) {
  const { href, endpoint, install } = useDocs();
  const stage = useRef<HTMLButtonElement>(null);
  const requested = useRef<string | null>(null);
  const [query, setQuery] = useState("");
  const [size, setSize] = useState(48);
  const [stroke, setStroke] = useState(1.5);
  const [color, setColor] = useState("");
  const [variant, setVariant] = useState<"outline" | "duotone">("outline");
  const [fill, setFill] = useState("");
  const [opacity, setOpacity] = useState(20);
  const [source, setSource] = useState(false);
  const terms = query
    .trim()
    .toLowerCase()
    .split(/[\s-]+/);
  const visible = iconCatalog.filter(({ label, keywords }) =>
    terms.every((term) => `${label.toLowerCase()} ${keywords}`.includes(term)),
  );
  const current = iconBySlug.get(selected ?? "send");
  useEffect(() => {
    if (requested.current && requested.current === selected) stage.current?.click();
    requested.current = null;
  }, [selected]);
  if (!current) throw new Error("Missing icons");
  const { Drawing, label, name, slug } = current;
  const path = `icons/${slug}`;
  const duotone = variant === "duotone";
  const appearance = {
    strokeWidth: stroke,
    color: color || undefined,
    variant,
    secondaryColor: fill || undefined,
    secondaryOpacity: opacity / 100,
  };
  const attributes = [
    `size={${size}}`,
    `strokeWidth={${stroke}}`,
    color && `color="${color}"`,
    duotone && 'variant="duotone"',
    duotone && fill && `secondaryColor="${fill}"`,
    duotone && opacity !== 20 && `secondaryOpacity={${opacity / 100}}`,
  ].filter(Boolean);
  const example = duotone
    ? `<${name}Icon
        ${attributes.join("\n        ")}
      />`
    : `<${name}Icon ${attributes.join(" ")} />`;
  const usage = `import { ${name}Icon } from "@/components/idiom/id/${path}";

export function ${name}Button() {
  return (
    <button type="button" aria-label="${label}">
      ${example}
    </button>
  );
}`;
  return (
    <>
      <Outline slug={path} />
      <section className="page icon-page">
        <PageTitle title="Icons" section="Icons" />
        <p>Animated SVG icons for React apps.</p>
        <div className="icon-browser">
          <div className="icon-inspector">
            <div className="icon-studio">
              <button
                ref={stage}
                className="icon-stage"
                type="button"
                aria-label={`Replay ${label}`}
              >
                <Drawing size={size} {...appearance} />
                <span>
                  <ReplayIcon motion="off" size={13} /> Replay
                </span>
              </button>
              <div className="icon-settings">
                <div className="icon-name">
                  <h2>{label}</h2>
                  <a href={href(`${path}/installation`)}>Install</a>
                  <CopyExample key={slug} usage={usage} />
                </div>
                <fieldset className="icon-variants" aria-label="Icon style">
                  <button
                    type="button"
                    aria-pressed={!duotone}
                    onClick={() => setVariant("outline")}
                  >
                    Outline
                  </button>
                  <button
                    type="button"
                    aria-pressed={duotone}
                    onClick={() => setVariant("duotone")}
                  >
                    Duotone
                  </button>
                </fieldset>
                <label>
                  Size
                  <input
                    type="range"
                    aria-label="Size"
                    style={{ backgroundSize: `${(100 * (size - 16)) / 48}% 3px, 100% 3px` }}
                    min="16"
                    max="64"
                    step="2"
                    value={size}
                    onChange={(e) => setSize(e.target.valueAsNumber)}
                  />
                  <span>{size}px</span>
                </label>
                <label>
                  Stroke
                  <input
                    type="range"
                    aria-label="Stroke"
                    style={{ backgroundSize: `${50 * (stroke - 1)}% 3px, 100% 3px` }}
                    min="1"
                    max="3"
                    step=".25"
                    value={stroke}
                    onChange={(e) => setStroke(e.target.valueAsNumber)}
                  />
                  <span>{stroke}</span>
                </label>
                <ColorControl label="Color" color={color} onChange={setColor} />
                {duotone && (
                  <>
                    <ColorControl label="Fill" color={fill} fallback={color} onChange={setFill} />
                    <label>
                      Opacity
                      <input
                        type="range"
                        aria-label="Fill opacity"
                        aria-valuetext={`${opacity}%`}
                        style={{ backgroundSize: `${opacity}% 3px, 100% 3px` }}
                        min="0"
                        max="100"
                        value={opacity}
                        onChange={(event) => setOpacity(event.target.valueAsNumber)}
                      />
                      <span>{opacity}%</span>
                    </label>
                  </>
                )}
              </div>
            </div>
            <div className="icon-filter">
              <SearchIcon size={16} />
              <input
                type="search"
                aria-label="Search icons"
                placeholder="Search icons"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <span role="status">
                {visible.length} {visible.length === 1 ? "icon" : "icons"}
              </span>
            </div>
          </div>
          <div className="icon-grid">
            {visible.map(({ Drawing, slug: key, label }) => (
              <a
                key={key}
                href={href(`icons/${key}`)}
                aria-current={key === slug ? "true" : undefined}
                onClick={(event) => {
                  if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
                  const preview = stage.current;
                  if (!preview) return;
                  if (key === slug) preview.click();
                  else requested.current = key;
                  if (
                    event.detail &&
                    preview.getBoundingClientRect().top < 100 &&
                    window.matchMedia("(max-width: 650px), (max-height: 669px)").matches
                  ) {
                    preview.scrollIntoView({ block: "start" });
                  }
                }}
              >
                <Drawing size={28} {...appearance} />
                {label}
              </a>
            ))}
          </div>
          {!visible.length && (
            <p>
              No matching icons.{" "}
              <button type="button" onClick={() => setQuery("")}>
                Clear search
              </button>
            </p>
          )}
        </div>
        <h2 data-section="Installation" id="installation">
          Install {name}Icon
        </h2>
        <p>
          Use the CLI or copy both files. The motion helper is shared by all icons. No extra
          packages or stylesheets are required.
        </p>
        <div className="example">
          <div className="file-tabs">
            <button type="button" aria-pressed={!source} onClick={() => setSource(false)}>
              CLI
            </button>
            <button type="button" aria-pressed={source} onClick={() => setSource(true)}>
              Source
            </button>
          </div>
          {source ? (
            <Source key={slug} url={endpoint(path)} icon />
          ) : (
            <Snippet text={install(path)} copyLabel="Copy install command" />
          )}
        </div>
        <h2 data-section="" id="usage">
          Usage
        </h2>
        <p>
          Wrap the icon in a labeled button or link. The whole control triggers motion. For a
          standalone image, give the SVG an <code>aria-label</code>.
        </p>
        <Snippet text={usage} copyLabel="Copy usage" />
        <p>
          <code>variant="duotone"</code> adds a fill that follows the icon color at 20% opacity. Set{" "}
          <code>secondaryColor</code> for a separate fill and <code>secondaryOpacity</code> from 0
          to 1 to adjust its strength.
        </p>
        <p>
          Icons play on hover, keyboard focus, click or tap. Set <code>motion="hover"</code> for
          hover and focus only, <code>motion="click"</code> for activation only, or{" "}
          <code>motion="off"</code> for a still icon. All icons respect reduced motion.
        </p>
      </section>
    </>
  );
}
