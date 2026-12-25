import { Suspense, use, useContext, useEffect, useRef, useState } from "react";
import { Checkbox } from "../registry/id/checkbox";
import skill from "../skills/idiom-ui/SKILL.md?raw";
import { CodeHighlighted } from "./code-highlighted";
import {
  type ComponentDoc,
  components,
  documentedProps,
  endpoint,
  href,
  install,
} from "./components";

import cliConfig from "./components.json?raw";
import { DocsSelect } from "./controls";
import { ThemeContext, ThemeEditor, useCustomCSS } from "./custom-theme";
import ThemeExample from "./examples/semantic";
import themeExampleSource from "./examples/semantic.tsx?raw";
import { Icon } from "./icon";
import { Outline, PageTitle, useCopy } from "./navigation";
import { ThemeBrowser } from "./theme-picker";

export function Snippet({ text, copyLabel = "Copy code" }: { text: string; copyLabel?: string }) {
  const { feedback, copy } = useCopy();
  return (
    <div className="snippet">
      {text.startsWith("npx ") || text.startsWith("npm ") ? (
        <pre>
          <code>{text}</code>
        </pre>
      ) : (
        <CodeHighlighted code={text} />
      )}
      <button
        type="button"
        className="icon-button"
        onClick={() => copy(text)}
        aria-label={copyLabel}
        title={copyLabel}
      >
        <Icon name={feedback === "Copied" ? "check" : "copy"} />
      </button>
      <span role="status">{feedback}</span>
    </div>
  );
}

function Sample({
  Preview,
  deferred = false,
}: {
  Preview: ComponentDoc["Preview"];
  deferred?: boolean;
}) {
  const element = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(!deferred);
  useEffect(() => {
    if (visible || !element.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) setVisible(true);
      },
      { rootMargin: "400px" },
    );
    observer.observe(element.current);
    return () => observer.disconnect();
  }, [visible]);
  return (
    <div ref={element} className="sample">
      {visible && (
        <Suspense fallback={<span role="status">Loading preview…</span>}>
          <Preview />
        </Suspense>
      )}
    </div>
  );
}

export function Overview() {
  const [list, setList] = useState(false);
  const [category, setCategory] = useState("All");
  const groups = [...new Set(components.map((item) => item.group))];
  const visible = groups.filter((group) => category === "All" || category === group);
  return (
    <>
      <div className="page">
        <PageTitle title="Components" section="Components" />
        <p>Animated components for React and React Native apps.</p>
      </div>
      <Outline slug="overview" key={category} />
      <section className="page">
        <div className="gallery-controls">
          {groups.length > 1 && (
            <DocsSelect
              compact
              label="Filter components"
              value={category}
              items={[
                { value: "All", label: "All categories" },
                ...groups.map((group) => ({
                  value: group,
                  label: group,
                })),
              ]}
              onChange={(group) => {
                setCategory(group);
                if (location.pathname.split("/")[3]) {
                  history.replaceState(history.state, "", href("overview"));
                }
              }}
            />
          )}
          <div className="switch-group">
            <button
              type="button"
              aria-label="Grid view"
              aria-pressed={!list}
              onClick={() => setList(false)}
            >
              <Icon name="overview" size={16} />
            </button>
            <button
              type="button"
              aria-label="List view"
              aria-pressed={list}
              onClick={() => setList(true)}
            >
              <Icon name="list" size={17} />
            </button>
          </div>
        </div>
        {visible.map((name) => (
          <section
            key={name}
            className="component-group"
            data-section={name}
            id={name.toLowerCase().replaceAll(" ", "-")}
          >
            <div className="section-heading">
              <h2>{name}</h2>
            </div>
            <div className={list ? "listing" : "gallery"}>
              {components
                .filter((item) => item.group === name)
                .map(({ slug, title, Preview, group, summary }) => (
                  <article key={slug} data-group={group}>
                    {!list && (
                      <div className="canvas">
                        <Sample Preview={Preview} deferred />
                      </div>
                    )}
                    <h3>
                      <a href={href(slug)}>
                        {list && <Icon name={slug} />}
                        {title}
                      </a>
                    </h3>
                    <p>{summary}</p>
                  </article>
                ))}
            </div>
          </section>
        ))}
      </section>
    </>
  );
}

type SourceItem = {
  dependencies: string[];
  files: { target: string; content: string }[];
};
export function Source({ url, icon = false }: { url: string; icon?: boolean }) {
  const [item, setItem] = useState<SourceItem>();
  const [index, setIndex] = useState(0);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    fetch(url, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("Source unavailable");
        return response.json();
      })
      .then(setItem)
      .catch(() => {
        if (!controller.signal.aborted) setFailed(true);
      });
    return () => controller.abort();
  }, [url]);
  if (failed) return <p role="alert">Could not load source. Reopen Source to retry.</p>;
  const selected = item?.files[index];
  if (!item || !selected) return <p role="status">Loading source…</p>;
  const destination = selected.target.replace(/^@components\//, "components/");
  return (
    <>
      {item.dependencies.length ? (
        <Snippet
          text={`npm install ${item.dependencies.join(" ")}`}
          copyLabel="Copy dependencies"
        />
      ) : (
        <p>
          Uses {icon ? "React" : "React Native"} only. Copy both TypeScript files into the paths
          shown below.
        </p>
      )}
      <div className="file-tabs">
        {item.files.map(({ target }, i) => (
          <button type="button" key={target} onClick={() => setIndex(i)} aria-pressed={i === index}>
            {target.endsWith("/lib/scope.tsx")
              ? "lib/scope.tsx"
              : target.includes("/icons/") && !icon
                ? `icons/${target.split("/").pop()}`
                : target.includes("/internal/")
                  ? `internal/${target.split("/").pop()}`
                  : target.split("/").pop()}
          </button>
        ))}
      </div>
      <code className="source-path">{destination}</code>
      <Snippet key={destination} text={selected.content} copyLabel={`Copy ${destination}`} />
    </>
  );
}

function InstallTheme() {
  const { active } = useContext(ThemeContext);
  const css = useCustomCSS();
  const [include, setInclude] = useState(true);
  if (!active) return null;
  return (
    <>
      <p>
        <Checkbox
          className="docs-check"
          label={`Include ${active.name} theme`}
          checked={include}
          onChange={(e) => setInclude(e.target.checked)}
        />
      </p>
      {include ? (
        <>
          <p>
            The command installs Idiom with its defaults. Paste this after the Tailwind import in
            your global CSS to match the preview. Adjust the import path and load any custom fonts.
            For manual installs, copy lib/custom.css from Source too.
          </p>
          <Snippet text={css} />
        </>
      ) : (
        <p>Use the Idiom defaults without extra CSS.</p>
      )}
    </>
  );
}

export function CopyExample({ usage }: { usage: string }) {
  const { copy, feedback } = useCopy();
  async function copyExample() {
    if (await copy(usage)) return;
    const code = document.querySelector("#usage ~ .snippet code");
    if (!code) return;
    code.scrollIntoView({ block: "center" });
    window.getSelection()?.selectAllChildren(code);
  }
  return (
    <>
      <button
        type="button"
        className="copy-example"
        onClick={copyExample}
        aria-label="Copy example"
        title="Copy example"
      >
        <Icon name={feedback === "Copied" ? "check" : "copy"} size={15} />
        <span>Copy example</span>
      </button>
      <span className="sr-only" role="status">
        {feedback}
      </span>
    </>
  );
}

export function Detail({ item }: { item: ComponentDoc }) {
  const [view, setView] = useState<"preview" | "source">("preview");
  const { slug, title, description, Preview } = item;
  const usage = use(item.usage());
  const native = item.group === "React Native";
  return (
    <>
      <div className="page">
        <PageTitle title={title} />
        {native && <p className="native-platform">React Native</p>}
        <p>{description}</p>
      </div>
      <Outline slug={slug} />
      <section className="page">
        <div className="example" data-component={slug} data-section="Preview" id="preview">
          <div className="file-tabs">
            <button
              type="button"
              aria-pressed={view === "preview"}
              onClick={() => setView("preview")}
            >
              <Icon name="eye" size={16} /> Preview
            </button>
            <button
              type="button"
              aria-pressed={view === "source"}
              onClick={() => setView("source")}
            >
              <Icon name="code" size={15} />
              Source
            </button>
            {view === "preview" && <CopyExample usage={usage} />}
          </div>
          {view === "source" ? (
            <Source key={slug} url={endpoint(slug)} />
          ) : (
            <div className="canvas">
              <Sample Preview={Preview} />
            </div>
          )}
        </div>
        {[
          "date-range-picker",
          "filter-builder",
          "environment-editor",
          "member-access",
          "console-sidebar",
          "ledger-sidebar",
        ].includes(slug) && (
          <p>
            Built with <a href={href("dropdown")}>Dropdown</a>. The install command includes its
            source.
          </p>
        )}
        {slug === "dropdown" && (
          <p>
            See it in <a href={href("date-range-picker")}>DateRangePicker</a>,{" "}
            <a href={href("filter-builder")}>FilterBuilder</a>,{" "}
            <a href={href("member-access")}>MemberAccess</a> and{" "}
            <a href={href("environment-editor")}>EnvironmentEditor</a>.
          </p>
        )}
        <h2 data-section="" id="installation">
          Installation
        </h2>
        {native ? (
          <p>
            In an Expo or React Native TypeScript app, copy the files from Source and use Copy
            example. If you already have a configured shadcn CLI, you can also run the command
            below. Keep the relative paths and adjust the example’s @ alias to match your app.
          </p>
        ) : (
          <p>
            Run in a <a href={href("installation")}>configured project</a> or copy the files from
            Source. Then use Copy example to get the full interactive preview.
          </p>
        )}
        <Snippet text={install(slug)} />
        {native ? (
          <p>
            The browser preview uses React Native Web. The native component follows the system
            appearance and reduced motion settings. Pass <code>colors</code> to override the
            palette.
          </p>
        ) : (
          <InstallTheme />
        )}
        <h2 data-section="" id="usage">
          Usage
        </h2>
        <Snippet text={usage} />
        <h2 data-section="" id="props">
          Props
        </h2>
        <p>
          {native
            ? "Use style and the forwarded ref to customize the root View."
            : slug === "dialog"
              ? "The ref and className apply to the popup. Use DialogClose inside the modal to dismiss it."
              : "Use className and the forwarded ref to customize the component. See Source for its complete TypeScript interface."}
        </p>
        <div className="props">
          <table>
            <thead>
              <tr>
                <th>Prop</th>
                <th>Type</th>
                <th>Default</th>
              </tr>
            </thead>
            <tbody>
              {documentedProps(item).map(([name, type, value]) => (
                <tr key={name}>
                  <th scope="row">
                    <code>{name}</code>
                  </th>
                  <td>
                    <code>{type}</code>
                  </td>
                  <td>{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}

const instructions = skill.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, "").trim();

function AgentSkill() {
  const { copy, feedback } = useCopy();
  const preview = useRef<HTMLDetailsElement>(null);
  return (
    <>
      <h2 data-section="" id="ai-skill">
        AI skill
      </h2>
      <p>
        Paste these instructions into a chat before describing your UI, or save the file as{" "}
        <code>idiom-ui/SKILL.md</code> in your agent’s skills folder.
      </p>
      <div className="file-actions">
        <button
          type="button"
          onClick={async () => {
            const copied = await copy(instructions);
            if (!copied && preview.current) preview.current.open = true;
          }}
        >
          <Icon name={feedback === "Copied" ? "check" : "copy"} size={14} />
          Copy for chat
        </button>
        <a href="/SKILL.md" download="SKILL.md">
          <Icon name="download" size={14} />
          Download SKILL.md
        </a>
        <span role="status">{feedback}</span>
      </div>
      <p>
        Agents can read the{" "}
        <a href="/llms.txt" target="_blank" rel="noreferrer">
          documentation index
        </a>{" "}
        or find examples and install URLs in the{" "}
        <a href="/catalog.json" target="_blank" rel="noreferrer">
          JSON catalog
        </a>
        .
      </p>
      <details ref={preview} className="skill-preview">
        <summary>Preview instructions</summary>
        <pre>{instructions}</pre>
      </details>
    </>
  );
}

export function Installation() {
  const example = components.find((item) => item.slug === "inline-edit");
  if (!example) throw new Error("Missing installation example");
  const usage = use(example.usage());
  return (
    <>
      <div className="page">
        <PageTitle title="Installation" />
        <p>
          For web components, start with React 19, TypeScript and Tailwind CSS v4.{" "}
          <a href="/id/icons">Animated icons</a> only need React and TypeScript.
        </p>
        <p>
          For Expo or React Native, pick a{" "}
          <a href={href("overview/react-native")}>mobile component</a> and copy its two TypeScript
          files from Source. The native examples use the built-in Animated API and need no CSS
          setup.
        </p>
      </div>
      <Outline slug="installation" />
      <section className="page">
        <AgentSkill />
        <h2 data-section="" id="install-with-the-cli">
          Install with the CLI
        </h2>
        <p>
          Keep your existing <code>components.json</code> if you have one. In a fresh Next.js App
          Router project, save this configuration as <code>components.json</code> at the project
          root. Adjust the CSS path and aliases to match your app.
        </p>
        <Snippet text={cliConfig.trim()} />
        <p>
          Choose a component from the sidebar and run its install command. For example, to add{" "}
          <a href={href(example.slug)}>{example.title}</a>, run
        </p>
        <Snippet text={install(example.slug)} />
        <p>
          Use the <a href={href("playground")}>playground</a> to customize a set of controls.
        </p>
        <InstallTheme />
        <p>
          The installer writes to your configured components directory. Each item includes the theme
          and class helper. If you already have a shared file, compare it with the version in
          Source. Merge updates into files you customized. You can also{" "}
          <a href={href("theming/custom-theme")}>use your own theme</a>.
        </p>
        <h2 data-section="" id="copy-files-manually">
          Copy files manually
        </h2>
        <p>
          Open Source on a component page and run the dependency command. Select each file and copy
          it to the path shown above the code. Replace <code>components/</code> with your components
          directory and keep the nested folders. For{" "}
          <a href={href("theming")}>semantic Tailwind classes</a>, copy <code>semantic.css</code>{" "}
          beside <code>theme.css</code>. Keep these folders within Tailwind’s scan path.
        </p>
        <h2 data-section="" id="use-it-in-your-app">
          Use it in your app
        </h2>
        <Snippet text={usage} />
        <p>
          Adjust the import for your project alias. See <a href={href("theming")}>Theming</a> to
          change colors, spacing or dark mode.
        </p>
      </section>
    </>
  );
}

export function Theming() {
  const customCSS = useCustomCSS();
  return (
    <>
      <div className="page">
        <PageTitle title="Theming" />
        <p>
          Every Idiom component includes a default light and dark theme. Keep your existing
          configuration or use your app’s colors.
        </p>
      </div>
      <Outline slug="theming" />
      <section className="page">
        <h2 data-section="" id="custom-theme">
          Browse themes
        </h2>
        <p>
          Themes adjust colors, typography, shadows and corners. Switch between light and dark in
          the header. Your choice stays in this browser. Ratios flag primary button text contrast
          below 4.5:1 in the current mode.
        </p>
        <p>
          <a href={href("playground")}>Open the playground</a> to fine-tune and export a local
          theme.
        </p>
        <ThemeBrowser />
        <ThemeEditor />
        <h2 data-section="" id="use-your-theme">
          Use your theme
        </h2>
        <p>
          The CLI includes <code>custom.css</code>. For manual installs, copy it from Source into{" "}
          <code>components/idiom/lib/</code>. Add this import after Tailwind in your global CSS. If
          your app already defines the theme variables, the import alone is enough.
        </p>
        <Snippet text={customCSS} />
        <p>
          The presets use <a href="/tweakcn-license.txt">tweakcn theme data</a>. You can also import
          Tailwind v4 CSS or registry JSON. The preview reads literal colors, radius, shadow and
          font family values from <code>:root</code> and <code>.dark</code>. Load any custom fonts
          in your app. Use <code>class="dark"</code> on the html element for dark exports and
          portalled dialogs. Remove the import to return to the defaults.
        </p>
        <h2 data-section="" id="semantic-utilities">
          Semantic Tailwind classes
        </h2>
        <p>
          Each component loads <code>theme.css</code> automatically. To use classes like{" "}
          <code>bg-primary</code> in your app, import <code>semantic.css</code> once in your
          Tailwind v4 stylesheet. Adjust the relative path to match your project.
        </p>
        <Snippet text={`@import "tailwindcss";\n@import "../components/idiom/id/semantic.css";`} />
        <p>
          If your app already defines these names, keep your own <code>@theme</code> rules after the
          imports. Use <code>bg-id-primary</code> or <code>text-id-muted</code> to target these
          components directly.
        </p>
        <h2 data-section="" id="color-tokens">
          Color tokens
        </h2>
        <div className="swatches">
          {[
            ["primary", "bg-primary"],
            ["on-primary", "text-primary-foreground"],
            ["link", "text-link"],
            ["background", "bg-background"],
            ["surface", "bg-card"],
            ["fg", "text-foreground"],
            ["subtle", "bg-muted"],
            ["muted", "text-muted-foreground"],
            ["line", "border-border"],
            ["focus", "ring-ring"],
            ["success", "text-success"],
            ["warning", "text-warning"],
            ["danger", "bg-destructive"],
            ["info-bg", "bg-accent"],
          ].map(([name, utility]) => (
            <div key={name}>
              <span aria-hidden="true" style={{ background: `var(--id-${name})` }} />
              <code>{utility}</code>
              <code>--id-{name}</code>
            </div>
          ))}
        </div>
        <h2 data-section="" id="example">
          Example
        </h2>
        <div className="semantic-demo">
          <ThemeExample />
        </div>
        <Snippet text={themeExampleSource.trim()} />
        <h2 data-section="" id="dark-mode">
          Dark mode
        </h2>
        <p>
          Set the class <code>dark</code> or <code>data-theme="dark"</code> on the html element so
          dialogs rendered in a portal inherit the same colors. Try the theme button in the header.
        </p>
        <Snippet text={'document.documentElement.classList.toggle("dark");'} />
        <h2 data-section="" id="local-overrides">
          Local overrides
        </h2>
        <p>
          Set variables on a wrapper to change just one area. For individual components, pass
          Tailwind utilities through className.
        </p>
        <Snippet text={`.settings {\n  --id-radius: 10px;\n  --id-space: 1.5rem;\n}`} />
      </section>
    </>
  );
}
