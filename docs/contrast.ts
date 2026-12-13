import type { CustomTheme } from "./theme-import";

function linear(byte: number) {
  const channel = byte / 255;
  return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
}

function luminance(pixels: Uint8ClampedArray, offset: number) {
  return (
    0.2126 * linear(pixels[offset] ?? 0) +
    0.7152 * linear(pixels[offset + 1] ?? 0) +
    0.0722 * linear(pixels[offset + 2] ?? 0)
  );
}

// Resolve the browser's supported color formats (including OKLCH) to sRGB in one read.
export function lowPrimaryContrast(themes: CustomTheme[], dark: boolean) {
  const warnings = new Map<CustomTheme, string>();
  if (!themes.length || typeof CanvasRenderingContext2D === "undefined") return warnings;
  const canvas = document.createElement("canvas");
  canvas.width = themes.length;
  canvas.height = 2;
  const context = canvas.getContext("2d");
  if (!context) return warnings;
  themes.forEach(({ light, dark: overrides }, x) => {
    const palette = dark ? { ...light, ...overrides } : light;
    for (const [y, token] of ["primary", "primary-foreground"].entries()) {
      const color = palette[token];
      if (!color) continue;
      context.fillStyle = "transparent";
      context.fillStyle = color;
      context.fillRect(x, y, 1, 1);
    }
  });
  const { data } = context.getImageData(0, 0, canvas.width, 2);
  themes.forEach((theme, index) => {
    const bg = index * 4;
    const fg = (index + canvas.width) * 4;
    // Partial and translucent imports also depend on the underlying component.
    if (data[bg + 3] !== 255 || data[fg + 3] !== 255) return;
    const a = luminance(data, bg);
    const b = luminance(data, fg);
    const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
    if (ratio < 4.5) warnings.set(theme, `${(Math.floor(ratio * 100) / 100).toFixed(2)}:1`);
  });
  return warnings;
}
