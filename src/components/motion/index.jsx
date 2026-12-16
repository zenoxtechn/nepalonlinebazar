"use client";

import { useEffect, useRef, useState } from "react";
import { animate, m, useInView, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";

import { DURATION, EASE, SPRING, STAGGER } from "./tokens";
import { useMotionTier } from "./use-motion-tier";

export { useMotionTier };

// ----------------------------------------------------------------------

// A small fixed amount, so even a section several screens tall still appears
const VIEWPORT = { once: true, amount: "some", margin: "0px 0px -60px 0px" };

export function Reveal({ children, delay = 0, className }) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: DURATION.reveal, ease: EASE.in, delay }}
    >
      {children}
    </m.div>
  );
}

export function Stagger({ children, className }) {
  return (
    <m.div
      className={className}
      initial="hidden"
      whileInView="shown"
      viewport={VIEWPORT}
      variants={{ shown: { transition: { staggerChildren: STAGGER } } }}
    >
      {children}
    </m.div>
  );
}

export function StaggerItem({ children, className }) {
  return (
    <m.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: 20 },
        shown: { opacity: 1, y: 0, transition: { duration: DURATION.reveal, ease: EASE.in } },
      }}
    >
      {children}
    </m.div>
  );
}

// Leans towards the pointer. Desktop only.
export function Tilt({ children, className, max = 7 }) {
  const tier = useMotionTier();
  const rotateX = useSpring(useMotionValue(0), SPRING);
  const rotateY = useSpring(useMotionValue(0), SPRING);

  const move = (event) => {
    if (tier !== "full") return;
    const box = event.currentTarget.getBoundingClientRect();
    rotateY.set(((event.clientX - box.left) / box.width - 0.5) * max * 2);
    rotateX.set((0.5 - (event.clientY - box.top) / box.height) * max * 2);
  };

  const reset = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <m.div
      className={className}
      onPointerMove={move}
      onPointerLeave={reset}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
    >
      {children}
    </m.div>
  );
}

export function Parallax({ children, className, distance = 40 }) {
  const tier = useMotionTier();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);

  return (
    <div ref={ref} className={className}>
      <m.div className="h-full w-full" style={{ y: tier === "full" ? y : 0 }}>
        {children}
      </m.div>
    </div>
  );
}

export function Counter({ value, suffix = "" }) {
  const tier = useMotionTier();
  const ref = useRef(null);
  const seen = useInView(ref, { once: true });
  const [shown, setShown] = useState(value);

  useEffect(() => {
    if (!seen || tier === "off") return undefined;
    const controls = animate(0, value, {
      duration: 1.4,
      ease: EASE.in,
      onUpdate: (latest) => setShown(Math.round(latest)),
    });
    return () => controls.stop();
  }, [seen, tier, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {shown.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}

export function SmokeBackground({ className = "" }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <div className="smoke-layer" />
      <div className="smoke-layer" />
    </div>
  );
}
