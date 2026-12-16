"use client";

import { useAppSelector } from "@/redux/hooks";

// ----------------------------------------------------------------------

// A dark brand colour used as TEXT is unreadable on a dark page. Components set it
// inline, so in dark mode it is swapped here for a light tint of the same colour.

const toRgb = (hex = "") => {
  const value = String(hex ?? "").replace("#", "");
  const full = value.length === 3 ? [...value].map((c) => c + c).join("") : value;

  if (!/^[0-9a-f]{6}$/i.test(full)) return null;

  return `rgb(${[0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16)).join(", ")})`;
};

const tint = (color) => `color-mix(in srgb, ${color} 35%, white)`;

export function DarkBrandColors() {
  const { vendor } = useAppSelector((state) => state.vendor);

  const rules = [vendor?.primary_color, vendor?.secondary_color]
    .map((hex) => {
      const rgb = toRgb(hex);
      if (!rgb) return "";

      // "color:" at the start or after ";" only, so backgrounds and borders are not matched
      return `html.dark :is([style^="color: ${rgb}"], [style*="; color: ${rgb}"]):not([style*="background-color: rgb(255, 255, 255)"]) { color: ${tint(hex)} !important; }`;
    })
    .join("\n");

  return <style>{rules}</style>;
}
