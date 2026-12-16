// WCAG contrast helpers. Used for text on brand colours and by the admin theme screen.

const channels = (hex) => {
  const value = String(hex ?? "").trim().replace("#", "");
  const full = value.length === 3 ? [...value].map((c) => c + c).join("") : value;

  return /^[0-9a-f]{6}$/i.test(full)
    ? [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16) / 255)
    : null;
};

const luminance = (rgb) => {
  const [r, g, b] = rgb.map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

export function contrast(first, second) {
  const a = channels(first);
  const b = channels(second);
  if (!a || !b) return null;

  const [high, low] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (high + 0.05) / (low + 0.05);
}

// White or near-black, whichever reads better on the colour
export function readableOn(color) {
  if (!channels(color)) return null;
  return contrast(color, "#ffffff") >= contrast(color, "#0f131a") ? "#ffffff" : "#0f131a";
}
