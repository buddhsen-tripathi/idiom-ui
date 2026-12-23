import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { type ComponentDoc, components, documentedProps } from "../docs/components";
import { Icon } from "../docs/icon";
import { iconCatalog, iconExample } from "../docs/icon-catalog";
import {
  componentInfo,
  guides,
  headTags,
  iconInfo,
  origin,
  type PageInfo,
  pageUrl,
  registryUrl,
} from "../docs/metadata";

type Link = { label: string; url: string; detail?: string };
type Section = {
  title: string;
  text?: string;
  code?: string;
  language?: string;
  links?: Link[];
  props?: ComponentDoc["props"];
};
type DocumentPage = {
  info: PageInfo;
  intro: string;
  sections: Section[];
  anchors: string[];
};

const icons = iconCatalog.map(iconInfo);
const groups = [...new Set(components.map((entry) => entry.group))];
const navigation = guides.map((info) => ({
  label:
    info.slug === "overview"
      ? "Components"
      : info.slug === "icons"
        ? "Icons"
        : info.slug[0]?.toUpperCase() + info.slug.slice(1),
  url: pageUrl(info),
}));
const install = (info: PageInfo, text: string): Section => ({
  title: "Installation",
  text,
  code: `npx shadcn add ${registryUrl(info)}`,
  language: "sh",
  links: [{ label: "Source files and dependencies (JSON)", url: registryUrl(info) }],
});

const iconProps: ComponentDoc["props"] = [
  ["size", "number | string", "24"],
  ["strokeWidth", "number | string", "1.5"],
  ["variant", "outline | duotone", "outline"],
  ["secondaryColor", "string", "currentColor"],
  ["secondaryOpacity", "number (0–1)", "0.2"],
  ["motion", "auto | hover | click | off", "auto"],
];

function iconPage(icon: (typeof iconCatalog)[number]): DocumentPage {
  const info = iconInfo(icon);
  return {
    info,
    intro: `${icon.description} ${info.symbol} is an animated SVG for React 19. Place it inside a labeled button or link to animate the icon when someone interacts with the control.`,
    anchors: ["overview", "installation", "usage"],
    sections: [
      install(
        info,
        "Use the shadcn CLI or copy the drawing and internal/motion-icon.tsx from the registry. Icons use the Web Animations API and need no CSS or animation package.",
      ),
      { title: "Usage", code: iconExample(icon), language: "tsx" },
      {
        title: "Props",
        props: iconProps,
        text: "Choose duotone to add a secondary fill. Motion follows hover, keyboard focus and activation by default. Use hover for hover and focus, click for activation, or off to disable it. Icons respect reduced motion.",
      },
    ],
  };
}

async function componentPage(item: ComponentDoc): Promise<DocumentPage> {
  const info = componentInfo(item);
  const native = info.platform === "React Native";
  return {
    info,
    intro: item.description,
    anchors: ["overview", "preview", "installation", "usage", "props"],
    sections: [
      install(
        info,
        native
          ? "In a React Native or Expo TypeScript app, copy both source files and keep the internal folder. You can also use a configured shadcn CLI. No Tailwind setup is required."
          : "Use React 19, TypeScript and Tailwind CSS v4. Run the command in a configured project or copy the source files and install the dependencies listed in the registry.",
      ),
      {
        title: "Usage",
        language: "tsx",
        code: await item.usage(),
      },
      { title: "Props", props: documentedProps(item) },
    ],
  };
}

function guidePage(info: PageInfo): DocumentPage {
  const guide = (anchors: string[], sections: Section[]): DocumentPage => ({
    info,
    intro: info.description,
    anchors: ["overview", ...anchors],
    sections,
  });
  switch (info.slug) {
    case "overview":
      return guide(
        groups.map((group) => group.toLowerCase().replaceAll(" ", "-")),
        groups.map((group) => ({
          title: group,
          links: components
            .filter((item) => item.group === group)
            .map((item) => ({
              label: item.title,
              detail: item.summary,
              url: pageUrl(componentInfo(item)),
            })),
        })),
      );
    case "icons":
      return guide(
        [],
        [
          {
            title: "React icons",
            links: icons.map((icon) => ({
              label: icon.symbol ?? icon.title,
              url: pageUrl(icon),
            })),
          },
        ],
      );
    case "installation":
      return guide(
        ["install-with-the-cli", "copy-files-manually", "use-it-in-your-app", "ai-skill"],
        [
          {
            title: "Install with the CLI",
            text: "For web components, use React 19, TypeScript and Tailwind CSS v4. Configure components.json for your aliases. The CLI copies editable files into your project. No Idiom runtime is required.",
            language: "sh",
            code: `npx shadcn add ${origin}/r/id/button.json`,
          },
          {
            title: "Copy files manually",
            text: "Open Source, install the listed dependencies and copy each file to the indicated target. Resolve @components to your components folder and keep relative imports intact. For Expo or React Native, copy the native component and internal/native.ts. Icons need only React and TypeScript.",
          },
          {
            title: "Use it in your app",
            language: "tsx",
            code: 'import { Button } from "@/components/idiom/id/button";\n\nexport function Save() {\n  return <Button type="submit">Save changes</Button>;\n}',
          },
          {
            title: "AI skill",
            text: "Paste the skill into your chat or install it with the Skills CLI.",
            code: "npx skills add buddhsen-tripathi/idiom-ui --skill idiom-ui",
            language: "sh",
            links: [
              { label: "Idiom UI agent instructions", url: `${origin}/SKILL.md` },
              { label: "Documentation index", url: `${origin}/llms.txt` },
              { label: "JSON catalog", url: `${origin}/catalog.json` },
            ],
          },
        ],
      );
    case "theming":
      return guide(
        [
          "custom-theme",
          "use-your-theme",
          "semantic-utilities",
          "color-tokens",
          "example",
          "dark-mode",
          "local-overrides",
        ],
        [
          {
            title: "Use your theme",
            text: "Choose a palette or import CSS or JSON in the playground. For individual web components, import idiom/lib/custom.css once after defining your theme variables. It maps primary, background, foreground and other tokens to Idiom variables.",
          },
          {
            title: "Semantic utilities",
            text: "Import idiom/id/semantic.css with Tailwind CSS v4 for utilities such as bg-id-primary. Scope local overrides to a parent element.",
          },
          {
            title: "Dark mode",
            text: "Set the dark class on the html element for dark exports and portalled dialogs. Native components follow system appearance and accept a colors prop.",
          },
        ],
      );
    case "playground":
      return guide(
        ["design", "install", "usage"],
        [
          {
            title: "Design",
            text: "Choose a palette or import a theme. Adjust colors, corners, texture, font and shadows. Select “Use only colors” to keep the default typography, corners and shadows.",
          },
          { title: "Install", language: "sh", code: `npx shadcn add ${origin}/r/id/kit.json` },
          {
            title: "Usage",
            text: "Save the exported ui.tsx as components/idiom/ui.tsx. Wrap ProjectSettings in Theme and pass your app’s dark mode setting to the dark prop.",
          },
        ],
      );
    default:
      throw new Error(`Unknown guide: ${info.slug}`);
  }
}

function markdown({ info, intro, sections }: DocumentPage) {
  const lines = [`# ${info.title}`, `[Idiom UI](${pageUrl(info)})`, intro];
  for (const { title, text, links, props, language, code } of sections) {
    lines.push(`## ${title}`);
    if (text) lines.push(text);
    if (code) lines.push(`\`\`\`${language}\n${code}\n\`\`\``);
    if (links)
      lines.push(
        links
          .map(({ label, url, detail }) => {
            const target = url.startsWith(`${origin}/id/`) ? `${url}.md` : url;
            return `- [${label}](${target})${detail ? ` — ${detail}` : ""}`;
          })
          .join("\n"),
      );
    if (props?.length)
      lines.push(
        [
          "Prop | Type | Default",
          "--- | --- | ---",
          ...props.map((row) => row.map((cell) => cell.replaceAll("|", "\\|")).join(" | ")),
        ].join("\n"),
      );
  }
  return `${lines.join("\n\n")}\n`;
}

function body({ info, intro, sections }: DocumentPage) {
  return renderToStaticMarkup(
    <article className="static-doc">
      <nav aria-label="Documentation">
        {navigation.map(({ label, url }) => (
          <a key={url} href={new URL(url).pathname}>
            {label}
          </a>
        ))}
      </nav>
      <h1>{info.title}</h1>
      {info.slug.startsWith("icons/") && <Icon name={info.slug} size={64} />}
      <p>{intro}</p>
      {sections.map(({ title, text, code, links, props }) => (
        <section key={title}>
          <h2>{title}</h2>
          {text && <p>{text}</p>}
          {code && (
            <pre>
              <code>{code}</code>
            </pre>
          )}
          {links && (
            <ul>
              {links.map(({ label, url, detail }) => (
                <li key={url}>
                  <a href={new URL(url).pathname}>{label}</a> {detail}
                </li>
              ))}
            </ul>
          )}
          {!!props?.length && (
            <table>
              <thead>
                <tr>
                  <th>Prop</th>
                  <th>Type</th>
                  <th>Default</th>
                </tr>
              </thead>
              <tbody>
                {props.map(([prop, type, initial]) => (
                  <tr key={prop}>
                    <th>{prop}</th>
                    <td>{type}</td>
                    <td>{initial}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
      ))}
      <a href={`/id/${info.slug}.md`}>View Markdown</a>
    </article>,
  );
}

export async function documents() {
  const pages = [
    ...guides.map(guidePage),
    ...(await Promise.all(components.map(componentPage))),
    ...iconCatalog.map(iconPage),
  ];
  return pages.map((page) => {
    const { info } = page;
    return {
      ...info,
      anchors: page.anchors,
      url: pageUrl(info),
      registry: info.symbol ? registryUrl(info) : undefined,
      head: headTags(info)
        .map(({ tag, attributes, text }) =>
          renderToStaticMarkup(createElement(tag, { ...attributes, "data-idiom": "" }, text)),
        )
        .join("\n    "),
      body: body(page),
      markdown: markdown(page),
      drawing: renderToStaticMarkup(<Icon name={info.slug} size={192} />),
    };
  });
}
