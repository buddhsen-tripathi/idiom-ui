import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { chromium } from "@playwright/test";
import { preview } from "vite";

// The homepage shares the first component in the gallery.
const featured = { overview: "particle-chart" };
// These icons read well when frozen partway through their animation. The rest are shown still.
const posed = new Set(
  ["bell", "book", "button", "button-group", "edit", "flask", "heart", "heatmap", "hourglass"].map(
    (name) => `icons/${name}`,
  ),
);

function heading({ title, platform }) {
  const icon = title.match(/^Animated (.+) icon for React$/)?.[1];
  if (icon) return { name: icon, detail: "Animated icon for React" };
  if (!platform) return { name: title, detail: "idiom.buddhsen.com" };
  return { name: title.replace(` for ${platform}`, ""), detail: platform };
}

/** Runs in the page: cover the docs with a 1200 × 630 card. */
async function compose({ kind, slug, name, detail, drawing, moving }) {
  const ink = "#e5551b";
  document.querySelector("#social")?.remove();
  const card = document.createElement("div");
  card.id = "social";
  card.style.cssText =
    "position:fixed;inset:0;z-index:9999;overflow:hidden;background:#f7f5f1;color:#1b1a18;font-family:'DM Sans Variable',sans-serif";
  card.innerHTML = `
    <div style="position:absolute;left:64px;top:56px;display:flex;align-items:center;gap:12px;font-size:28px;font-weight:600">
      <svg width="40" height="40" viewBox="4 2 26 24" fill="${ink}"><path d="M6 12 12 8v13l-6 4zm8-4 6-4v20l-6 4zm8 3 5-3v13l-5 3z"/></svg>
      Idiom UI
    </div>
    <div style="position:absolute;left:64px;bottom:56px;width:430px">
      <div data-name style="font-weight:600;line-height:1.04;letter-spacing:-.035em;text-wrap:balance"></div>
      <div data-detail style="margin-top:16px;font-size:26px;color:#77736b"></div>
    </div>`;
  const label = card.querySelector("[data-name]");
  label.textContent = name;
  label.style.fontSize = name.length > 24 ? "46px" : "60px";
  card.querySelector("[data-detail]").textContent = detail;

  if (kind === "component") {
    const canvas = document.querySelector("#preview .canvas");
    const sample = canvas.querySelector(".sample");
    const { width } = sample.getBoundingClientRect();
    // Keep the wrappers that preview styles select on, without their own layout.
    const example = canvas.closest(".example").cloneNode(false);
    example.id = "social-example";
    example.style.cssText = `all:unset;position:absolute;left:0;top:0;transform-origin:0 0;width:${width}px`;
    const holder = canvas.cloneNode(false);
    holder.style.cssText = "all:unset;display:block";
    sample.style.width = `${width}px`;
    holder.append(sample);
    example.append(holder);
    card.append(example);
    document.body.append(card);
  } else {
    const art = document.createElement("div");
    art.style.cssText = `position:absolute;left:640px;top:105px;width:420px;height:420px;color:${ink}`;
    if (slug === "icons") {
      art.style.cssText += ";display:grid;grid-template-columns:repeat(4,1fr);gap:44px";
      for (const icon of [...document.querySelectorAll(".icon-grid svg")].slice(0, 16)) {
        const copy = icon.cloneNode(true);
        copy.setAttribute("width", "100%");
        copy.setAttribute("height", "100%");
        art.append(copy);
      }
    } else {
      art.innerHTML = drawing;
      if (moving) pose(document.querySelector(`.icon-grid a[href$="/${slug}"]`), art);
      art.firstElementChild.setAttribute("width", "420");
      art.firstElementChild.setAttribute("height", "420");
    }
    card.append(art);
    document.body.append(card);
  }
  await document.fonts.ready;

  /** Copy a frame from partway through the hover animation. */
  function pose(control, art) {
    const source = control.querySelector("svg");
    control.dispatchEvent(new PointerEvent("pointerenter", { pointerType: "mouse" }));
    const animations = source.getAnimations({ subtree: true });
    const end = Math.max(...animations.map((a) => a.effect.getComputedTiming().endTime));
    for (const animation of animations) {
      animation.pause();
      animation.currentTime = end * 0.32;
    }
    const parts = source.querySelectorAll("*");
    for (const [index, part] of art.querySelectorAll("svg *").entries()) {
      const style = getComputedStyle(parts[index]);
      for (const name of [
        "opacity",
        "fillOpacity",
        "strokeDasharray",
        "strokeDashoffset",
        "transform",
        "transformBox",
        "transformOrigin",
      ])
        part.style[name] = style[name];
    }
    for (const animation of animations) animation.cancel();
  }
}

/** Runs in the page: scale the visible part of a component, not the empty space around it. */
function fit() {
  const example = document.querySelector("#social-example");
  const sample = example.querySelector(".sample");
  let subject = sample;
  let boxes;
  for (;;) {
    const shown = [...subject.children].filter((child) => {
      const box = child.getBoundingClientRect();
      return box.width > 1 && box.height > 1;
    });
    const style = getComputedStyle(subject);
    const painted =
      style.borderTopWidth !== "0px" ||
      style.boxShadow !== "none" ||
      style.backgroundColor !== "rgba(0, 0, 0, 0)";
    if (shown.length !== 1 || (painted && subject !== sample)) {
      boxes = (painted || !shown.length ? [subject] : shown).map((e) => e.getBoundingClientRect());
      break;
    }
    subject = shown[0];
  }
  const x = Math.min(...boxes.map((b) => b.left));
  const y = Math.min(...boxes.map((b) => b.top));
  const box = {
    left: x,
    top: y,
    width: Math.max(...boxes.map((b) => b.right)) - x,
    height: Math.max(...boxes.map((b) => b.bottom)) - y,
  };
  // Sidebars run off the bottom edge so their text stays readable.
  const tall = box.height > box.width * 2;
  const scale = tall ? 420 / box.width : Math.min(600 / box.width, 550 / box.height, 3.2);
  const left = 850 - (box.width * scale) / 2 - box.left * scale;
  const top = (tall ? 56 : 315 - (box.height * scale) / 2) - box.top * scale;
  example.style.transform = `translate(${left}px, ${top}px) scale(${scale})`;
}

/** Photograph the built components and icons for link previews. */
export async function socialImages(pages) {
  const site = await preview({
    logLevel: "error",
    preview: { host: "127.0.0.1", port: 4180, open: false },
  });
  const origin = `http://127.0.0.1:${site.httpServer.address().port}`;
  const browser = await chromium.launch().catch(async (error) => {
    await site.close();
    throw new Error(
      "Share images need Chromium. Run pnpm exec playwright install --only-shell chromium.",
      { cause: error },
    );
  });
  const queue = [...pages];
  async function work() {
    const tab = await browser.newPage({ viewport: { width: 1200, height: 630 } });
    await tab.route("**/*", (route) =>
      route.request().url().startsWith(origin) ? route.continue() : route.abort(),
    );
    for (let page = queue.shift(); page; page = queue.shift()) {
      const slug = featured[page.slug] ?? page.slug;
      const component = slug !== page.slug || (page.symbol && !slug.startsWith("icons/"));
      const url = `${origin}/id/${component ? slug : "icons"}`;
      if (tab.url() !== url) {
        await tab.goto(url);
        await tab
          .locator(component ? "#preview .sample > *" : ".icon-grid svg")
          .first()
          .waitFor();
      }
      await tab.evaluate(compose, {
        kind: component ? "component" : "icon",
        slug,
        drawing: page.drawing,
        moving: posed.has(slug),
        ...heading(page),
      });
      if (component) {
        // Entrance motion restarts when the component moves into the card.
        await tab.waitForTimeout(1500);
        await tab.evaluate(fit);
      }
      const file = `dist/social/${page.slug}.png`;
      await mkdir(dirname(file), { recursive: true });
      await writeFile(file, await tab.screenshot());
    }
    await tab.close();
  }
  try {
    await Promise.all(Array.from({ length: 4 }, work));
  } finally {
    await browser.close();
    await site.close();
  }
}
