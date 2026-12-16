"use client";

import { useEffect, useState } from "react";

// "full" on desktops, "lite" on touch or low-memory devices, "off" for reduced motion.
// Starts as "lite" so the server render and first paint never differ.
export function useMotionTier() {
  const [tier, setTier] = useState("lite");

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");

    const update = () => {
      const weak = (navigator.deviceMemory ?? 8) <= 4;
      setTier(reduced.matches ? "off" : fine.matches && !weak ? "full" : "lite");
    };

    update();
    reduced.addEventListener("change", update);
    fine.addEventListener("change", update);

    return () => {
      reduced.removeEventListener("change", update);
      fine.removeEventListener("change", update);
    };
  }, []);

  return tier;
}
