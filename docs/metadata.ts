import type { ComponentDoc } from "./components";

export const origin = "https://idiom.buddhsen.com";
const brand = "Idiom UI";
export const guides = [
  {
    slug: "overview",
    title: "Animated components for React and React Native",
    description:
      "Explore animated React and React Native components with TypeScript examples. Copy the source or install individual components with the shadcn CLI.",
  },
  {
    slug: "icons",
    title: "Animated SVG icons for React",
    description:
      "Browse animated React icons in outline and duotone styles. Customize colors, size and stroke, preview interactions and copy the TypeScript source.",
  },
  {
    slug: "installation",
    title: "Install Idiom UI components and icons",
    description:
      "Add a React component, React Native component or SVG icon to your project. Follow the shadcn CLI or manual setup and get instructions for AI agents.",
  },
  {
    slug: "theming",
    title: "Customize React component themes",
    description:
      "Use your own colors, fonts and shadows with Idiom UI. Map Tailwind CSS v4 utilities to theme variables and configure light and dark modes.",
  },
  {
    slug: "playground",
    title: "React theme playground",
    description:
      "Try themes on interactive React controls, import CSS or JSON, and export a scoped theme and settings form for your app.",
  },
];

export type PageInfo = {
  slug: string;
  title: string;
  description: string;
  platform?: string;
  symbol?: string;
};

export function componentInfo(item: ComponentDoc): PageInfo {
  const platform = item.group === "React Native" ? "React Native" : "React";
  const label = item.title.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/^Api /, "API ");
  return {
    slug: item.slug,
    title: `${label} for ${platform}`,
    description: `${item.summary} Try ${item.title} for ${platform}, view its props and copy the TypeScript example.`,
    platform,
    symbol: item.title,
  };
}

export function iconInfo({
  slug,
  label,
  name,
  description,
}: {
  slug: string;
  label: string;
  name: string;
  description: string;
}): PageInfo {
  return {
    slug: `icons/${slug}`,
    title: `Animated ${label} icon for React`,
    description: `${description} Preview and install ${name}Icon for React in outline or duotone.`,
    platform: "React",
    symbol: `${name}Icon`,
  };
}

export const pageUrl = (info: PageInfo) => `${origin}/id/${info.slug}`;
export const registryUrl = (info: PageInfo) => `${origin}/r/id/${info.slug}.json`;

type Tag = {
  tag: "meta" | "link" | "script" | "title";
  attributes?: Record<string, string>;
  text?: string;
};

export function headTags(info: PageInfo): Tag[] {
  const url = pageUrl(info);
  const title = `${info.title} · ${brand}`;
  const image = `${origin}/social/${info.slug}.png`;
  const icon = info.slug.startsWith("icons/");
  const index = info.slug === "overview" || info.slug === "icons";
  const website = {
    "@type": "WebSite",
    "@id": `${origin}/#website`,
    name: brand,
    url: origin,
  };
  const page = {
    "@type": index ? "CollectionPage" : "WebPage",
    name: info.title,
    description: info.description,
    url,
    inLanguage: "en",
    isPartOf: { "@id": website["@id"] },
    ...(info.symbol && {
      mainEntity: {
        "@type": "SoftwareSourceCode",
        name: info.symbol,
        programmingLanguage: "TypeScript",
        runtimePlatform: info.platform,
        codeRepository: "https://github.com/buddhsen-tripathi/idiom-ui",
        license: "https://github.com/buddhsen-tripathi/idiom-ui/blob/main/LICENSE",
        url: registryUrl(info),
      },
    }),
  };
  const breadcrumbs = [
    { name: brand, item: `${origin}/id/overview` },
    ...(icon ? [{ name: "Icons", item: `${origin}/id/icons` }] : []),
    { name: info.title, item: url },
  ];
  const graph = [
    website,
    page,
    ...(info.slug === "overview"
      ? []
      : [
          {
            "@type": "BreadcrumbList",
            itemListElement: breadcrumbs.map((crumb, i) => ({
              "@type": "ListItem",
              position: i + 1,
              ...crumb,
            })),
          },
        ]),
  ];
  const properties = {
    "og:site_name": brand,
    "og:type": "website",
    "og:title": title,
    "og:description": info.description,
    "og:url": url,
    "og:image": image,
    "og:image:width": "1200",
    "og:image:height": "630",
    "og:image:alt": title,
  };
  return [
    { tag: "title", text: title },
    { tag: "meta", attributes: { name: "description", content: info.description } },
    { tag: "link", attributes: { rel: "canonical", href: url } },
    { tag: "link", attributes: { rel: "alternate", type: "text/markdown", href: `${url}.md` } },
    { tag: "meta", attributes: { name: "twitter:card", content: "summary_large_image" } },
    ...Object.entries(properties).map(([property, content]) => ({
      tag: "meta" as const,
      attributes: { property, content },
    })),
    {
      tag: "script",
      attributes: { type: "application/ld+json" },
      text: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replaceAll(
        "<",
        "\\u003c",
      ),
    },
  ];
}

export function updateHead(info: PageInfo) {
  const tags = headTags(info);
  const nodes = tags.map(({ tag, attributes, text }) => {
    const node = document.createElement(tag);
    node.dataset.idiom = "";
    for (const [key, value] of Object.entries(attributes ?? {})) node.setAttribute(key, value);
    if (text) node.textContent = text;
    return node;
  });
  for (const node of document.head.querySelectorAll("[data-idiom]")) node.remove();
  document.head.append(...nodes);
}
