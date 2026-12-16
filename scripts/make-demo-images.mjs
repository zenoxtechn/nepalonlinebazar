// Draws the placeholder artwork in public/demo. Self-made, so there is nothing to licence.
import { mkdirSync, writeFileSync } from "node:fs";

const esc = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;");

const svg = (width, height, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" font-family="Arial, sans-serif">${body}</svg>\n`;

const gradient = (id, from, to) =>
  `<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient>`;

const text = (x, y, size, value, fill = "#fff", extra = "") =>
  `<text x="${x}" y="${y}" font-size="${size}" font-weight="700" text-anchor="middle" fill="${fill}" ${extra}>${esc(value)}</text>`;

// One simple scene per kind of work
const SCENES = {
  flex: (a) => `<rect x="90" y="190" width="620" height="330" rx="10" fill="#fff"/><rect x="90" y="190" width="620" height="90" fill="${a}"/>${text(400, 250, 40, "GRAND OPENING")}${text(400, 380, 56, "SAMPLE MART", "#111827")}${text(400, 450, 28, "Banner 8 ft x 4 ft", "#4b5563")}<circle cx="120" cy="215" r="8" fill="#fff"/><circle cx="680" cy="215" r="8" fill="#fff"/>`,
  board2d: (a) => `<rect x="120" y="200" width="560" height="280" rx="18" fill="#fff"/><rect x="145" y="225" width="510" height="230" rx="10" fill="none" stroke="${a}" stroke-width="8"/>${text(400, 335, 60, "SAMPLE CAFE", "#111827")}${text(400, 400, 28, "Coffee  |  Bakery", "#4b5563")}`,
  board3d: (a) => `<rect x="90" y="220" width="620" height="240" rx="12" fill="#1f2937"/>${[12, 9, 6, 3].map((o) => text(400 + o, 370 + o, 100, "HIMAL", "#0b1220")).join("")}${text(400, 370, 100, "HIMAL", a)}${text(400, 430, 30, "3D LETTERS", "#e5e7eb")}`,
  led: (a) => `<rect x="80" y="120" width="640" height="440" fill="#0b1020"/><rect x="140" y="220" width="520" height="220" rx="110" fill="none" stroke="${a}" stroke-width="26" opacity="0.35"/><rect x="140" y="220" width="520" height="220" rx="110" fill="none" stroke="#fff" stroke-width="8"/>${text(400, 362, 88, "OPEN", a, 'stroke="#fff" stroke-width="2"')}`,
  acrylic: (a) => `<rect x="170" y="170" width="460" height="340" rx="24" fill="#fff" opacity="0.55" stroke="#fff" stroke-width="5"/>${[[200, 200], [600, 200], [200, 480], [600, 480]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="14" fill="#9ca3af"/>`).join("")}${text(400, 330, 46, "Dr. Sample", "#111827")}${text(400, 390, 28, "Dental Clinic", a)}`,
  laser: (a) => `<rect x="130" y="160" width="540" height="380" rx="14" fill="#c99a6b"/>${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<ellipse cx="400" cy="350" rx="150" ry="55" fill="none" stroke="#5b3a1e" stroke-width="3" transform="rotate(${i * 22.5} 400 350)"/>`).join("")}<circle cx="400" cy="350" r="26" fill="${a}"/>`,
  sticker: (a) => [[270, 270, a, "NEW"], [530, 290, "#f59e0b", "SALE"], [330, 470, "#10b981", "FRESH"], [560, 480, "#ec4899", "HOT"]].map(([x, y, fill, label]) => `<circle cx="${x}" cy="${y}" r="104" fill="#fff"/><circle cx="${x}" cy="${y}" r="90" fill="${fill}"/>${text(x, y + 15, 42, label)}`).join(""),
  shop: (a) => `<rect x="120" y="200" width="560" height="360" fill="#f9fafb"/><rect x="100" y="150" width="600" height="90" rx="8" fill="#111827"/>${text(400, 210, 42, "SAMPLE STORE")}${[0, 1, 2, 3, 4, 5, 6].map((i) => `<path d="M${120 + i * 80} 240h80v34a40 40 0 0 1-80 0z" fill="${i % 2 ? "#fff" : a}"/>`).join("")}<rect x="160" y="330" width="250" height="180" fill="#bfdbfe"/><rect x="470" y="330" width="150" height="230" fill="#374151"/>`,
};

const PROJECTS = [
  ["flex", "#4338ca", "#a5b4fc"], ["board2d", "#0e7490", "#99f6e4"], ["board3d", "#f59e0b", "#fde68a"], ["led", "#22d3ee", "#334155"],
  ["acrylic", "#be185d", "#fbcfe8"], ["laser", "#7c2d12", "#fed7aa"], ["sticker", "#6366f1", "#c7d2fe"], ["shop", "#dc2626", "#fecaca"],
];

mkdirSync("public/demo", { recursive: true });
const save = (name, content) => writeFileSync(`public/demo/${name}.svg`, content);

for (const [name, strong, soft] of PROJECTS) {
  for (const [index, from, to] of [[1, soft, strong], [2, strong, "#1f2937"]]) {
    const accent = index === 1 ? strong : "#be185d";
    save(`${name}-${index}`, svg(800, 700, `<defs>${gradient("bg", from, to)}</defs><rect width="800" height="700" fill="url(#bg)"/>${SCENES[name](accent)}${text(730, 670, 22, "SAMPLE", "#fff", 'opacity="0.8"')}`));
  }
}

save("logo", svg(128, 128, `<defs>${gradient("bg", "#4338ca", "#be185d")}</defs><rect width="128" height="128" rx="30" fill="url(#bg)"/>${text(64, 84, 56, "SD")}`));
