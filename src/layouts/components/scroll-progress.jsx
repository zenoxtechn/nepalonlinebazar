"use client";

import { m, useScroll, useSpring } from "framer-motion";

// A brand-coloured line along the header that fills as the page is read
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 26, restDelta: 0.001 });

  return (
    <m.span
      aria-hidden="true"
      className="absolute inset-x-0 -bottom-px h-[3px] origin-left bg-gradient-to-r from-primary via-accent to-secondary"
      style={{ scaleX }}
    />
  );
}
