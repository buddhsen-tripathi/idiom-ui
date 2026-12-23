import "@fontsource-variable/dm-sans/index.css";
import "./styles.css";
import { lazy, Suspense, useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { CollectionContext, collections, useDocs } from "./collection";
import { PreviewTheme } from "./custom-theme";
import { Icon } from "./icon";
import { iconBySlug, iconCatalog } from "./icon-catalog";
import { SectionContext } from "./navigation";
import { Detail, Installation, Overview, Theming } from "./pages";
import { searchDocs } from "./search";
import { ThemePicker } from "./theme-picker";

const Icons = lazy(() => import("./icons"));
const Playground = lazy(() => import("./playground"));
const dashboardHref = "/id/overview";
const repository = "buddhsen-tripathi/idiom-ui";
const repo = `https://github.com/${repository}`;
const library = [
  { slug: "overview", title: "Components", Page: Overview },
  { slug: "icons", title: "Icons" },
] as const;
const guides = [
  { slug: "playground", title: "Playground", Page: Playground },
  { slug: "installation", title: "Installation", Page: Installation },
  { slug: "theming", title: "Theming", Page: Theming },
] as const;
function currentRoute() {
  const path = location.hash.startsWith("#/") ? location.hash.slice(1) : location.pathname;
  const [, collectionSlug = "", pageSlug, segment, iconSection] = path.split("/");
  const collection =
    collections.find((item) =>
      pageSlug === "icons" || pageSlug === "playground"
        ? item.slug === "id"
        : item.slug === collectionSlug || item.aliases.includes(collectionSlug),
    ) ?? collections[0];
  const page =
    [...library, ...guides, ...collection.components].find((item) => item.slug === pageSlug) ??
    library[0];
  const selected =
    page.slug === "icons" && segment && iconBySlug.has(segment) ? segment : undefined;
  const section = (page.slug === "icons" ? iconSection : segment)?.replaceAll("%20", "-");
  const pathname = `/${collection.slug}/${page.slug}${selected ? `/${selected}` : ""}${section ? `/${section}` : ""}`;
  return { collection, page, selected, section, pathname };
}

function GitHubLink() {
  const [stars, setStars] = useState<number>();
  const [iconFailed, setIconFailed] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    fetch(`https://api.github.com/repos/${repository}`, {
      signal: controller.signal,
      referrerPolicy: "no-referrer",
    })
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        const count = data?.stargazers_count;
        if (Number.isSafeInteger(count) && count >= 0) setStars(count);
      })
      .catch(() => {});
    return () => controller.abort();
  }, []);
  const unit = stars === 1 ? "star" : "stars";
  return (
    <a
      href={repo}
      className="github"
      target="_blank"
      rel="noopener noreferrer"
      title={stars === undefined ? "Star on GitHub" : `GitHub, ${stars} ${unit}`}
    >
      {iconFailed ? (
        "GitHub"
      ) : (
        <img
          src="https://cdn.simpleicons.org/github/171717"
          width="17"
          height="17"
          alt="GitHub"
          referrerPolicy="no-referrer"
          onError={() => setIconFailed(true)}
        />
      )}
      <span>
        <Icon name="star" size={14} />
        {stars === undefined
          ? "Star"
          : stars.toLocaleString("en", { notation: "compact", maximumFractionDigits: 1 })}
        {stars !== undefined && <span className="sr-only"> {unit}</span>}
      </span>
    </a>
  );
}

function Sidebar({ active, dismiss }: { active: string; dismiss?: () => void }) {
  const { components, href } = useDocs();
  const groups = [...new Set(components.map((item) => item.group ?? "Core"))];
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
      <h2>Library</h2>
      {links(library)}
      <h2>Guides</h2>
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
              group === "Highlights" ||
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

const searchKeywords: Record<string, string> = {
  icons: "animated svg",
  ...Object.fromEntries(
    iconCatalog.map(({ slug, keywords }) => [`icons/${slug}`, `icon svg ${keywords}`]),
  ),
  theming: "themes",
  "installation/ai-skill": "agent chat SKILL.md",
};

function Search() {
  const { collection, href } = useDocs();
  const navigation = [
    ...[...library, ...guides].map((guide) => ({ ...guide, site: collection })),
    { slug: "installation/ai-skill", title: "AI skill", site: collection },
    ...collection.components.map((item) => ({ ...item, site: collection })),
    ...iconCatalog.map(({ label, slug }) => ({
      title: `${label} icon`,
      slug: `icons/${slug}`,
      site: collections[0],
    })),
  ];
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const showSearch = useCallback(() => {
    setOpen(true);
    dialog.current?.showModal();
  }, []);
  const matches = searchDocs(query);
  const results = navigation.filter((item) =>
    matches(item.title, item.site, searchKeywords[item.slug] ?? item.slug),
  );
  useEffect(() => {
    const shortcut = (event: KeyboardEvent) => {
      if (
        !document.querySelector('[role="dialog"]:not([popover]), dialog[open], :popover-open') &&
        (event.ctrlKey || event.metaKey) &&
        event.key.toLowerCase() === "k"
      ) {
        event.preventDefault();
        showSearch();
      }
    };
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, [showSearch]);
  return (
    <>
      <button
        type="button"
        className="search"
        aria-keyshortcuts="Meta+K Control+K"
        onClick={showSearch}
      >
        <Icon name="search" size={16} />
        <span className="max-[730px]:sr-only">Search docs</span>
        <kbd>⌘ K</kbd>
      </button>
      <dialog
        ref={dialog}
        className="search-modal"
        aria-label="Search docs"
        onClose={() => {
          setOpen(false);
          setQuery("");
        }}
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
                dialog.current?.querySelector("a")?.click();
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
        {open &&
          results.map((item) => (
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
  const { collection, page } = route;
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
    function navigate() {
      setRoute(currentRoute());
    }
    function follow(event: MouseEvent) {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        !(event.target instanceof Element)
      )
        return;
      const link = event.target.closest<HTMLAnchorElement>('a[href^="/"]');
      if (
        !link ||
        link.target ||
        link.hasAttribute("download") ||
        link.origin !== location.origin ||
        !collections.some(({ slug }) => link.pathname.startsWith(`/${slug}/`))
      )
        return;
      event.preventDefault();
      if (link.href !== location.href) history.pushState(null, "", link.href);
      navigate();
    }
    document.addEventListener("click", follow);
    window.addEventListener("popstate", navigate);
    return () => {
      document.removeEventListener("click", follow);
      window.removeEventListener("popstate", navigate);
    };
  }, []);
  const previous = useRef(route);
  useLayoutEffect(() => {
    if (location.pathname !== route.pathname || location.hash.startsWith("#/")) {
      history.replaceState(history.state, "", route.pathname + location.search);
    }
    const selectingIcon =
      page.slug === "icons" && previous.current.page === page && !!route.selected && !route.section;
    if (previous.current !== route && !selectingIcon) main.current?.focus({ preventScroll: true });
    previous.current = route;
    if (!selectingIcon && !route.section) window.scrollTo(0, 0);
  }, [route, page]);
  useEffect(() => {
    const current = document.querySelector("aside [aria-current=page]");
    if (
      current &&
      (current.getBoundingClientRect().bottom > window.innerHeight ||
        current.getBoundingClientRect().top < 150)
    )
      current.scrollIntoView({ block: "nearest" });
    document.title =
      collection.slug === "id"
        ? `${page.title} · idiom`
        : `${page.title} · ${collection.title} · idiom`;
  }, [page, collection]);
  useEffect(() => {
    if (collection.slug === "id") return;
    const robots = document.createElement("meta");
    robots.name = "robots";
    robots.content = "noindex";
    document.head.append(robots);
    return () => robots.remove();
  }, [collection]);
  function toggleTheme() {
    setMode(dark ? "light" : "dark");
  }
  return (
    <PreviewTheme dark={dark} scoped={page.slug === "playground"}>
      <CollectionContext.Provider value={collection} key={collection.slug}>
        <header>
          <div className="topbar">
            <button
              className="icon-button menu"
              type="button"
              aria-label="Open navigation"
              aria-haspopup="dialog"
              aria-controls="navigation-drawer"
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
            <div className="actions">
              <svg className="corner" width="62" height="54" viewBox="0 0 62 54" aria-hidden="true">
                <path d="M0 8.5C25 8.5 36 53.5 62 53.5V0H0Z" fill="var(--shell)" />
                <path d="M0 8.5C25 8.5 36 53.5 62 53.5" stroke="var(--line)" fill="none" />
              </svg>
              <Search />
              <ThemePicker mode={mode} setMode={setMode} />
              <GitHubLink />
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
        <dialog id="navigation-drawer" className="drawer" ref={drawer} aria-label="Navigation">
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
        <div className="layout">
          <aside>
            <Sidebar active={page.slug} />
          </aside>
          <main data-collection={collection.slug} ref={main} tabIndex={-1}>
            <SectionContext.Provider value={route.section}>
              <Suspense fallback={<p role="status">Loading…</p>}>
                {"Page" in page ? (
                  <page.Page key={page.slug === "overview" ? collection.slug : page.slug} />
                ) : "Preview" in page ? (
                  <Detail item={page} key={page.slug} />
                ) : (
                  <Icons selected={route.selected} />
                )}
              </Suspense>
            </SectionContext.Provider>
            {page.slug === "overview" && (
              <footer>
                {collection.slug === "id"
                  ? "Idiom · MIT License"
                  : `Idiom is independent. No affiliation with or endorsement by ${collection.title}.`}
              </footer>
            )}
            <a
              className="maker"
              href="https://www.buddhsentripathi.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                key={dark ? "night" : "day"}
                src={
                  dark
                    ? "https://cdn.buddhsentripathi.com/assets/profpic.jpg"
                    : "https://cdn.buddhsentripathi.com/assets/profpic2.jpg"
                }
                alt=""
                width="42"
                height="44"
                referrerPolicy="no-referrer"
                onError={(event) => {
                  event.currentTarget.hidden = true;
                }}
              />
              <span>
                Made by
                <strong>Buddhsen Tripathi</strong>
              </span>
            </a>
          </main>
        </div>
      </CollectionContext.Provider>
    </PreviewTheme>
  );
}

const root = document.getElementById("root");
if (root) createRoot(root).render(<App />);
