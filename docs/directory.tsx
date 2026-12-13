import { useState } from "react";
import { collections, useDocs } from "./collection";
import { Icon } from "./icon";
import { searchDocs } from "./search";

const library = new Map<
  string,
  { title: string; summary: string; group: string; sites: typeof collections }
>();
for (const site of collections) {
  for (const item of site.components) {
    const existing = library.get(item.slug);
    if (existing) existing.sites.push(site);
    else
      library.set(item.slug, {
        title: item.title,
        summary: item.summary,
        group: item.group ?? "Core",
        sites: [site],
      });
  }
}

export function Directory() {
  const { href } = useDocs();
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState("");
  const matches = searchDocs(query);
  const entries = [...library].filter(
    ([, item]) => (!group || group === item.group) && matches(item.title, item.sites, item.summary),
  );
  return (
    <section className="directory">
      <h1>Components</h1>
      <p>
        Choose a component, then open a collection to try it. Shared designs include a Compare view.
      </p>
      <div className="directory-tools">
        <input
          type="search"
          aria-label="Find components"
          placeholder="Find a component or collection…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <select aria-label="Category" value={group} onChange={(e) => setGroup(e.target.value)}>
          <option value="">All categories</option>
          {[...new Set([...library.values()].map((item) => item.group))].map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
      </div>
      {!entries.length && (
        <p role="status">No matching components. Try another search or category.</p>
      )}
      {entries.map(([slug, item]) => (
        <div className="directory-item" key={slug}>
          <Icon name={slug} size={20} />
          <span>
            <strong>{item.title}</strong>
            <small>{item.summary}</small>
          </span>
          <div>
            {item.sites.map((site) => (
              <a
                key={site.slug}
                aria-label={`${site.title} ${item.title}`}
                href={href(slug, site.slug)}
              >
                {site.title}
                <Icon name="next" size={13} />
              </a>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
