type Tokens = Record<string, string>;
export type CustomTheme = { light: Tokens; dark: Tokens };

const colors = new Set([
  "background",
  "foreground",
  "card",
  "card-foreground",
  "popover",
  "popover-foreground",
  "primary",
  "primary-foreground",
  "secondary",
  "secondary-foreground",
  "muted",
  "muted-foreground",
  "accent",
  "accent-foreground",
  "border",
  "input",
  "ring",
  "destructive",
  "destructive-foreground",
  "chart-1",
]);
const properties = new Map([
  ["radius", "border-radius"],
  ["font-sans", "font-family"],
  ["shadow", "box-shadow"],
  ["shadow-sm", "box-shadow"],
]);

// Only literal values for supported tokens reach the preview or clipboard.
function tokens(source: unknown): Tokens {
  const result: Tokens = {};
  if (!source || typeof source !== "object") return result;
  for (const [name, raw] of Object.entries(source)) {
    const key = name.replace(/^--/, "");
    const property = colors.has(key) ? "color" : properties.get(key);
    if (!property) continue;
    const value = typeof raw === "string" ? raw.trim() : "";
    if (
      !value ||
      value.length > 512 ||
      /[;{}<>!\\]|\/\*|\b(?:url|var|env|attr)\s*\(|^(?:inherit|initial|unset|revert|revert-layer)$/i.test(
        value,
      ) ||
      !CSS.supports(property, value)
    ) {
      throw new Error(`Invalid --${key}. Use a literal Tailwind v4 value.`);
    }
    result[key] = value;
  }
  return result;
}

function cssTheme(text: string): CustomTheme {
  // Parse a detached stylesheet. Never attach pasted rules to the document.
  const sheet = new CSSStyleSheet();
  sheet.replaceSync(text);
  const theme = { light: {}, dark: {} };
  function visit(rules: CSSRuleList) {
    for (const rule of rules) {
      if (rule instanceof CSSLayerBlockRule) visit(rule.cssRules);
      if (!(rule instanceof CSSStyleRule)) continue;
      const names = Array.from(rule.style).filter((name) => name.startsWith("--"));
      const values = Object.fromEntries(
        names.map((name) => [name, rule.style.getPropertyValue(name)]),
      );
      for (const selector of rule.selectorText.split(",")) {
        if (selector.trim() === ":root") Object.assign(theme.light, tokens(values));
        if ([".dark", ":root.dark", '[data-theme="dark"]'].includes(selector.trim()))
          Object.assign(theme.dark, tokens(values));
      }
    }
  }
  visit(sheet.cssRules);
  return theme;
}

export function parseTheme(source: string): CustomTheme {
  const text = source.trim();
  if (text.length > 100_000) throw new Error("Paste a theme under 100,000 characters.");
  let theme: CustomTheme;
  if (text.startsWith("{")) {
    type RegistryVars = { theme?: unknown; light?: unknown; dark?: unknown };
    let data: RegistryVars & { cssVars?: RegistryVars };
    try {
      data = JSON.parse(text);
    } catch {
      throw new Error("Check the JSON syntax and paste the complete theme.");
    }
    const vars = data.cssVars ?? data;
    theme = { light: { ...tokens(vars.theme), ...tokens(vars.light) }, dark: tokens(vars.dark) };
  } else {
    theme = cssTheme(text);
  }
  if (!Object.keys(theme.light).length && !Object.keys(theme.dark).length) {
    throw new Error("Paste :root or .dark CSS variables, or a tweakcn registry JSON export.");
  }
  return theme;
}

export function themeCSS(theme: CustomTheme) {
  function block(selector: string, values: Tokens) {
    const entries = Object.entries(values);
    if (!entries.length) return "";
    return `${selector} {\n${entries.map(([name, value]) => `  --${name}: ${value};`).join("\n")}\n}`;
  }
  return [block(":root", theme.light), block(".dark", theme.dark)].filter(Boolean).join("\n\n");
}
