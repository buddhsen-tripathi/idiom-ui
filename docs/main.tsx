import "@fontsource-variable/dm-sans/index.css";
import "./styles.css";
import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { CollectionContext, collections, useDocs } from "./collection";
import { PreviewTheme } from "./custom-theme";
import { Directory } from "./directory";
import { Icon } from "./icon";
import { Detail, Installation, Overview, Theming } from "./pages";
import { searchDocs } from "./search";
import { ThemePicker } from "./theme-picker";

const Playground = lazy(() => import("./playground"));
const dashboardHref = "#/id/overview";
const directoryHref = "#/components";
const repo = "https://github.com/buddhsen-tripathi/idiom-ui";
const guides = [
  { slug: "overview", title: "Components", Page: Overview },
  { slug: "playground", title: "Playground", Page: Playground },
  { slug: "installation", title: "Installation", Page: Installation },
  { slug: "theming", title: "Theming", Page: Theming },
] as const;
function currentRoute() {
  const [, collectionSlug = "", pageSlug, section] = location.hash.split("/");
  const collection =
    collections.find(
      (item) => item.slug === collectionSlug || item.aliases.includes(collectionSlug),
    ) ?? collections[0];
  if (!collection) throw new Error("Missing collection");
  const page =
    [...guides, ...collection.components].find((item) => item.slug === pageSlug) ?? guides[0];
  return {
    collection,
    page,
    section: section?.replaceAll("%20", "-"),
    directory: collectionSlug === "components",
  };
}

function CollectionMark({ logo, slug }: { logo?: string; slug: string }) {
  const [failed, setFailed] = useState(false);
  if (!logo || failed)
    return (
      <span aria-hidden="true" className="collection-mark" data-site={slug}>
        {slug}
      </span>
    );
  return (
    <img
      className="collection-mark"
      data-site={slug}
      src={logo}
      alt=""
      width={30}
      height={30}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
    />
  );
}

function Sidebar({ active, dismiss }: { active: string; dismiss?: () => void }) {
  const { collection, components, href } = useDocs();
  const [open, setOpen] = useState(false);
  const picker = useRef<HTMLFieldSetElement>(null);
  const groups = [...new Set(components.map((item) => item.group ?? "Core"))];
  useEffect(() => {
    if (!open) return;
    function close(event: PointerEvent) {
      if (!picker.current?.contains(event.target as Node)) setOpen(false);
    }
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape" || event.defaultPrevented) return;
      event.preventDefault();
      setOpen(false);
      picker.current?.querySelector("button")?.focus();
    }
    window.addEventListener("pointerdown", close);
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      window.removeEventListener("pointerdown", close);
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  function links(items: readonly { slug: string; title: string }[]) {
    return items.map(({ slug, title }) => (
      <a
        key={slug}
        href={href(slug)}
        aria-current={active === slug ? "page" : undefined}
        onClick={dismiss}
      >
        <Icon name={slug} size={16} />
        {title}
      </a>
    ));
  }

  return (
    <nav aria-label="Documentation">
      <fieldset
        className="picker"
        aria-label="Collections"
        ref={picker}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
        }}
      >
        <button type="button" aria-expanded={open} onClick={() => setOpen(!open)}>
          <CollectionMark logo={collection.logo} slug={collection.slug} />
          <span>
            {collection.title}
            <small>
              {collection.slug === "id" ? "Original collection" : "Inspired collection"}
            </small>
          </span>
          <span className="sr-only">Switch collection</span>
          <Icon name="down" size={14} />
        </button>
        {open && (
          <div className="choices">
            <span>Collections</span>
            {collections.map((option) => (
              <a
                key={option.slug}
                href={href(
                  [...guides, ...option.components].some((item) => item.slug === active)
                    ? active
                    : "overview",
                  option.slug,
                )}
                onClick={() => {
                  setOpen(false);
                  dismiss?.();
                }}
              >
                <CollectionMark logo={option.logo} slug={option.slug} />
                {option.title}
                {option === collection && <Icon name="check" size={16} />}
              </a>
            ))}
            <a
              href={`${repo}/issues/new?template=collection.md`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Request a collection <Icon name="external" size={14} />
            </a>
          </div>
        )}
      </fieldset>
      <a className="all-components" href={directoryHref} onClick={dismiss}>
        <Icon name="list" size={16} />
        All components
      </a>
      <h2>Getting started</h2>
      {links(guides)}
      {groups.map((group) => {
        const items = components.filter((item) => (item.group ?? "Core") === group);
        if (groups.length === 1)
          return (
            <div key={group}>
              <h2>{group}</h2>
              {links(items)}
            </div>
          );
        return (
          <details
            className="nav-group"
            key={group}
            open={
              collection.slug === "id" ||
              group === "Core" ||
              items.some((item) => item.slug === active)
            }
          >
            <summary>
              {group}
              <Icon name="next" size={14} />
            </summary>
            {links(items)}
          </details>
        );
      })}
    </nav>
  );
}

function Search() {
  const { collection, href } = useDocs();
  const navigation = [
    ...guides.map((guide) => ({ ...guide, site: collection })),
    ...[collection, ...collections.filter((site) => site !== collection)].flatMap((site) =>
      site.components.map((item) => ({ ...item, site })),
    ),
  ];
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const matches = searchDocs(query);
  const results = navigation.filter((item) =>
    matches(item.title, [item.site], item.slug === "theming" ? "themes" : ""),
  );
  useEffect(() => {
    const shortcut = (event: KeyboardEvent) => {
      if (
        !document.querySelector('[role="dialog"]:not([popover]), dialog[open], :popover-open') &&
        (event.ctrlKey || event.metaKey) &&
        event.key.toLowerCase() === "k"
      ) {
        event.preventDefault();
        dialog.current?.showModal();
      }
    };
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, []);
  return (
    <>
      <button
        type="button"
        className="search"
        aria-keyshortcuts="Meta+K Control+K"
        onClick={() => dialog.current?.showModal()}
      >
        <Icon name="search" size={16} />
        <span className="max-[730px]:sr-only">Search docs</span>
        <kbd>⌘ K</kbd>
      </button>
      <dialog
        ref={dialog}
        className="search-modal"
        aria-label="Search docs"
        onClose={() => setQuery("")}
        onKeyDown={(event) => {
          if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
          const targets = Array.from(event.currentTarget.querySelectorAll<HTMLElement>("input, a"));
          const index = targets.indexOf(event.target as HTMLElement);
          if (index < 0) return;
          event.preventDefault();
          targets[index + (event.key === "ArrowDown" ? 1 : -1)]?.focus();
        }}
      >
        <div>
          <Icon name="search" size={16} />
          <input
            aria-label="Find a page"
            placeholder="Search docs"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && results[0]) {
                location.hash = href(results[0].slug, results[0].site.slug);
                dialog.current?.close();
              }
            }}
          />
          <button
            type="button"
            aria-label="Close search"
            className="icon-button"
            onClick={() => dialog.current?.close()}
          >
            <Icon name="close" />
          </button>
        </div>
        {results.length === 0 && <p>No pages found.</p>}
        {results.map((item) => (
          <a
            href={href(item.slug, item.site.slug)}
            key={item.site.slug + item.slug}
            onClick={() => dialog.current?.close()}
          >
            <Icon name={item.slug} />
            {item.title} <small className="ml-auto text-(--quiet)">{item.site.title}</small>
          </a>
        ))}
      </dialog>
    </>
  );
}

function App() {
  const [route, setRoute] = useState(currentRoute);
  const { collection, page, directory } = route;
  const [mode, setMode] = useState(() => localStorage.getItem("idiom-theme") ?? "light");
  const [systemDark, setSystemDark] = useState(
    () => window.matchMedia("(prefers-color-scheme: dark)").matches,
  );
  const dark = mode === "system" ? systemDark : mode === "dark";
  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const update = () => setSystemDark(media.matches);
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  useLayoutEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("idiom-theme", mode);
  }, [mode, dark]);
  const drawer = useRef<HTMLDialogElement>(null);
  const main = useRef<HTMLElement>(null);
  useEffect(() => {
    const navigate = () => {
      setRoute(currentRoute());
      main.current?.focus({ preventScroll: true });
    };
    window.addEventListener("hashchange", navigate);
    return () => window.removeEventListener("hashchange", navigate);
  }, []);
  useLayoutEffect(() => {
    if (!location.hash || location.hash === "#/") {
      history.replaceState(history.state, "", dashboardHref);
    }
    const target = route.section ? document.getElementById(route.section) : null;
    if (target?.hasAttribute("data-section")) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [route]);
  useEffect(() => {
    const current = document.querySelector("aside [aria-current=page]");
    if (
      current &&
      (current.getBoundingClientRect().bottom > window.innerHeight ||
        current.getBoundingClientRect().top < 150)
    )
      current.scrollIntoView({ block: "nearest" });
    document.title = directory
      ? "Components · idiom"
      : collection.slug === "id"
        ? `${page.title} · idiom`
        : `${page.title} · ${collection.title} · idiom`;
  }, [page, collection, directory]);
  function toggleTheme() {
    setMode(dark ? "light" : "dark");
  }
  return (
    <PreviewTheme dark={dark} scoped={page.slug === "playground"}>
      <CollectionContext.Provider
        value={collection}
        key={page.slug === "playground" ? "playground" : collection.slug}
      >
        <header className={directory ? "directory-header" : undefined}>
          <div className="topbar">
            <button
              className="icon-button menu"
              type="button"
              aria-label="Open navigation"
              onClick={() => drawer.current?.showModal()}
            >
              <Icon name="menu" />
            </button>
            <a href={dashboardHref} className="brand">
              <svg
                aria-hidden="true"
                width="29"
                height="30"
                viewBox="0 0 29 30"
                fill="currentColor"
              >
                <path d="M1 10 8 6v16l-7 4zm10-5 7-4v24l-7 4zm10 4 7-4v15l-7 4z" />
              </svg>
              idiom
            </a>
            {directory && (
              <nav className="directory-links" aria-label="Browse">
                <a href={dashboardHref}>Components</a>
                <a href="#/id/installation">Installation</a>
                <a href="#/id/theming">Theming</a>
              </nav>
            )}
            <div className="actions">
              <svg className="corner" width="62" height="54" viewBox="0 0 62 54" aria-hidden="true">
                <path d="M0 8.5C25 8.5 36 53.5 62 53.5V0H0Z" fill="var(--shell)" />
                <path d="M0 8.5C25 8.5 36 53.5 62 53.5" stroke="var(--line)" fill="none" />
              </svg>
              <Search />
              <ThemePicker mode={mode} setMode={setMode} />
              <a href={repo} className="github" target="_blank" rel="noopener noreferrer">
                GitHub <Icon name="external" size={15} />
              </a>
              <button
                type="button"
                className="icon-button theme"
                aria-label={`Switch to ${dark ? "light" : "dark"} mode`}
                onClick={toggleTheme}
              >
                <Icon name={dark ? "sun" : "moon"} size={16} />
              </button>
            </div>
          </div>
        </header>
        <dialog className="drawer" ref={drawer} aria-label="Navigation">
          <button
            type="button"
            className="icon-button"
            aria-label="Close navigation"
            onClick={() => drawer.current?.close()}
          >
            <Icon name="close" />
          </button>
          <Sidebar active={page.slug} dismiss={() => drawer.current?.close()} />
        </dialog>
        {directory ? (
          <main ref={main} className="directory-main" data-collection="id" tabIndex={-1}>
            <Directory />
          </main>
        ) : (
          <div className="layout">
            <aside>
              <Sidebar active={page.slug} />
            </aside>
            <main data-collection={collection.slug} ref={main} tabIndex={-1}>
              <Suspense fallback={<p role="status">Loading…</p>}>
                {"Page" in page ? <page.Page /> : <Detail item={page} key={page.slug} />}
              </Suspense>
              <footer>
                {collection.slug === "id"
                  ? "Original idiom components · MIT licensed"
                  : `idiom is an independent project. This collection is inspired by ${collection.title} and is not affiliated with or endorsed by ${collection.title}.`}
              </footer>
            </main>
          </div>
        )}
      </CollectionContext.Provider>
    </PreviewTheme>
  );
}

const root = document.getElementById("root");
if (root) createRoot(root).render(<App />);
