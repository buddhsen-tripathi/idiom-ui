import sites from "../collections.json" with { type: "json" };

type Site = { slug: string; title: string };

export function searchDocs(query: string) {
  const terms = query
    .toLowerCase()
    .split(/[\s-]+/)
    .filter(Boolean);
  return (title: string, site: Site, description = "") => {
    const text = [title, description].map((field) => field.toLowerCase().replace(/[\s-]/g, ""));
    return terms.every((term) =>
      Object.hasOwn(sites, term)
        ? site.slug === term
        : site.title.toLowerCase().includes(term) || text.some((field) => field.includes(term)),
    );
  };
}
