"use client";

import { useState, useEffect, useRef } from "react";

import { Iconify } from "@/components/iconify";
import { useShopStats } from "@/api/shop-stats";

// ----------------------------------------------------------------------

function AnimatedCounter({ value, duration = 1800, symbol = "" }) {
  const target = parseFloat(String(value).replace(/[^0-9.]/g, "")) || 0;
  const isDecimal = target % 1 !== 0;

  const ref = useRef(null);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    let frame;
    let started = false;

    const run = () => {
      const start = performance.now();
      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - (1 - progress) ** 4;
        setCount(isDecimal ? eased * target : Math.floor(eased * target));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };

    // No IntersectionObserver (or reduced motion): just show the final number
    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      setCount(target);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          started = true;
          run();
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(node);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [target, isDecimal, duration]);

  return (
    <span ref={ref}>
      {isDecimal ? count.toFixed(1) : Math.floor(count).toLocaleString()}
      {symbol}
    </span>
  );
}

// ----------------------------------------------------------------------

export function AboutStats() {
  const { stats } = useShopStats();

  if (!stats.length) return null;

  return (
    <section className="my-10 md:my-16">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mx-auto mb-10 max-w-xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary-ink">By the numbers</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-ink md:text-4xl">
            A bazar that keeps <span className="text-gradient">growing</span>
          </h2>
        </div>

        <div
          className={`grid grid-cols-2 gap-4 ${
            stats.length >= 4 ? "md:grid-cols-4" : stats.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"
          }`}
        >
          {stats.map((stat, index) => (
            <div
              key={`${stat.label}-${index}`}
              className="group relative overflow-hidden rounded-3xl border border-line bg-surface p-6 text-center shadow-soft transition-transform duration-300 hover:-translate-y-1 md:p-8"
            >
              <div
                aria-hidden="true"
                className="absolute -right-10 -top-10 size-32 rounded-full bg-primary/10 blur-2xl transition-opacity group-hover:opacity-100"
              />
              <span className="relative mx-auto flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary-ink">
                <Iconify icon={stat.icon || "solar:star-bold-duotone"} width={26} />
              </span>
              <p className="relative mt-5 font-display text-4xl font-extrabold tracking-tight text-gradient md:text-5xl">
                <AnimatedCounter value={stat.value} symbol={stat.suffix} />
              </p>
              <p className="relative mt-2 text-sm font-medium text-muted">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
