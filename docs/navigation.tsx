import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState } from "react";
import { href } from "./components";
import { Icon } from "./icon";

export function useCopy() {
  const [feedback, setFeedback] = useState("");
  useEffect(() => {
    if (!feedback) return;
    const timer = setTimeout(() => setFeedback(""), 2000);
    return () => clearTimeout(timer);
  }, [feedback]);
  async function copy(text: string, success = "Copied") {
    try {
      await navigator.clipboard.writeText(text);
      setFeedback(success);
      return true;
    } catch {
      setFeedback("Select and copy manually");
      return false;
    }
  }
  return { copy, feedback };
}

function pageText() {
  const blocks = document.querySelectorAll<HTMLElement>(
    ".page h1, .page > p, .page > h2, .page > .snippet code, .icon-page .example .snippet code, .props table, .swatches > div, .component-group h2, .component-group article > h3 a",
  );
  return Array.from(blocks, (block) => {
    if (block.matches(".swatches > div"))
      return Array.from(block.querySelectorAll("code"), (item) => item.textContent).join(" → ");
    if (block instanceof HTMLTableElement) {
      const rows = Array.from(block.rows, (row) =>
        Array.from(row.cells, (cell) => cell.textContent.replaceAll("|", "\\|")).join(" | "),
      );
      rows.splice(1, 0, "--- | --- | ---");
      return rows.join("\n");
    }
    if (block instanceof HTMLAnchorElement) return `[${block.textContent.trim()}](${block.href})`;
    if (block.matches(".snippet code")) return `\`\`\`\n${block.textContent}\n\`\`\``;
    if (block.matches("h1,h2,h3"))
      return `${"#".repeat(Number(block.tagName[1]))} ${block.textContent}`;
    return block.textContent;
  }).join("\n\n");
}

export function PageTitle({ title, section = "Overview" }: { title: string; section?: string }) {
  const { copy, feedback } = useCopy();
  return (
    <div className="page-title" id="overview" data-section={section}>
      <h1>{title}</h1>
      <div className="page-tools">
        <button type="button" aria-label="Copy page" onClick={() => copy(pageText())}>
          <Icon name="copy" size={14} />
          <span>Copy Page</span>
        </button>
        <button
          type="button"
          aria-label="Copy page link"
          title="Copy page link"
          onClick={() => copy(location.href, "Link copied")}
        >
          <Icon name="link" size={15} />
        </button>
        <span role="status">{feedback}</span>
      </div>
    </div>
  );
}

export const SectionContext = createContext<string | undefined>(undefined);

export function Outline({ slug }: { slug: string }) {
  const [sections, setSections] = useState<HTMLElement[]>([]);
  const [expanded, setExpanded] = useState(false);
  const [active, setActive] = useState("");
  const section = useContext(SectionContext);
  const nav = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  useLayoutEffect(() => {
    const targets = [...document.querySelectorAll<HTMLElement>(".page [data-section]")];
    const reversed = [...targets].reverse();
    setSections(targets);
    const selected = targets.find((target) => target.id === section);
    function update() {
      const bottom =
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
      const current = reversed.find((target) => target.getBoundingClientRect().top <= 136);
      if (bottom && selected && selected.getBoundingClientRect().top >= 90) {
        setActive(selected.id);
      } else {
        setActive(
          (bottom && window.scrollY > 0 ? targets.at(-1) : (current ?? targets[0]))?.id ?? "",
        );
      }
    }
    selected?.scrollIntoView();
    update();
    window.addEventListener("scroll", update);
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [section]);
  useEffect(() => {
    if (!expanded) return;
    function dismiss(event: Event) {
      if (event.target instanceof Node && !nav.current?.contains(event.target)) setExpanded(false);
    }
    function close(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setExpanded(false);
      toggle.current?.focus();
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
      document.removeEventListener("keydown", close);
    };
  }, [expanded]);
  const name = (target: HTMLElement) => target.dataset.section || target.textContent;
  // The title already names the first section.
  const current = sections.slice(1).find((target) => target.id === active);
  return (
    <nav className="page-outline" aria-label="On this page" ref={nav}>
      <div className="outline-label">
        <Icon name="outline" size={16} />
        On this page
      </div>
      <button
        ref={toggle}
        type="button"
        aria-label={`On this page${current ? `: ${name(current)}` : ""}`}
        aria-expanded={expanded}
        onClick={() => setExpanded(!expanded)}
      >
        <Icon name="outline" size={16} />
        <span>{current ? name(current) : "On this page"}</span>
        <Icon name="next" size={15} />
      </button>
      <div className="outline-links">
        {sections.map((target) => (
          <a
            key={target.id}
            href={`${href(slug)}/${target.id}`}
            aria-current={active === target.id ? "location" : undefined}
            onClick={(event) => {
              if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
              setExpanded(false);
              if (location.pathname === event.currentTarget.pathname) target.scrollIntoView();
            }}
          >
            {name(target)}
          </a>
        ))}
      </div>
    </nav>
  );
}
