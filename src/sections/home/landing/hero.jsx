"use client";

import { Fragment, useEffect, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { ArrowRight } from "lucide-react";

import { paths } from "@/routes/paths";
import { useAppSelector } from "@/redux/hooks";
import { Button, Skeleton } from "@/components/ui";
import { Parallax, SmokeBackground, useMotionTier } from "@/components/motion";
import { DURATION, EASE } from "@/components/motion/tokens";
import { htmlToPlainText } from "@/utils/html-text";

// Shown while the CMS has no banners
const FALLBACK = {
  title: "Everything you need, delivered",
  description: "Shop all kinds of products online at great prices, with secure payment and fast delivery.",
  featured_image: "/assets/banner/2.jpg",
  product_url: paths.product.root,
  button_text: "Shop now",
};

export function Hero({ sliders, isLoading }) {
  const slides = sliders?.length ? sliders : [FALLBACK];
  const tier = useMotionTier();
  const { vendor } = useAppSelector((state) => state.vendor);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (slides.length < 2 || paused || tier === "off") return undefined;
    const timer = setInterval(() => setIndex((value) => value + 1), 6000);
    return () => clearInterval(timer);
  }, [slides.length, paused, tier]);

  const slide = slides[index % slides.length];
  const title = htmlToPlainText(slide.title);

  return (
    <section
      className="relative -mx-2 overflow-hidden px-4 py-10 md:py-16 lg:-mx-4 lg:py-20"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      <SmokeBackground className="fade-edges" />

      {isLoading ? (
        <div className="relative grid gap-8 lg:grid-cols-2">
          <div className="flex flex-col gap-4">
            <Skeleton className="h-40" />
            <Skeleton className="h-16" />
            <Skeleton className="h-12 w-64" />
          </div>
          <Skeleton className="order-first aspect-[5/4] lg:order-none" />
        </div>
      ) : (
        <div className="relative grid items-center gap-10 lg:grid-cols-2">
          <div key={title}>
            <p className="rise font-script text-3xl text-accent">{vendor?.vendor_name}</p>
            <h1 className="mt-2 font-display text-4xl leading-[1.08] font-extrabold tracking-tight text-ink sm:text-5xl lg:text-6xl">
              {title.split(" ").map((word, i) => (
                <Fragment key={`${word}-${i}`}>
                  <span
                    className={`rise inline-block pb-1 ${i > 2 ? "text-gradient" : ""}`}
                    style={{ animationDelay: `${i * 60}ms` }}
                  >
                    {word}
                  </span>{" "}
                </Fragment>
              ))}
            </h1>
            <p className="rise mt-5 max-w-xl text-lg text-muted" style={{ animationDelay: "200ms" }}>
              {htmlToPlainText(slide.description)}
            </p>
            <div className="rise mt-8 flex flex-wrap gap-3" style={{ animationDelay: "280ms" }}>
              <Button href={slide.product_url && slide.product_url !== "#" ? slide.product_url : paths.product.root} size="lg">
                {slide.button_text || "Shop Now"}
                <ArrowRight size={18} aria-hidden="true" />
              </Button>
              <Button href={paths.category} variant="glass" size="lg">
                Explore Products
              </Button>
            </div>
            {slides.length > 1 && (
              <div className="mt-8 flex gap-2">
                {slides.map((item, i) => (
                  <button
                    key={i}
                    type="button"
                    aria-label={`Show banner ${i + 1}`}
                    aria-current={i === index % slides.length}
                    onClick={() => setIndex(i)}
                    className="flex h-11 w-8 cursor-pointer items-center"
                  >
                    <span className={`h-1.5 w-full rounded-full ${i === index % slides.length ? "bg-primary" : "bg-line"}`} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* On mobile the banner image comes first (order 0 of the stack) */}
          <div className="order-first lg:order-none">
          <Parallax distance={24}>
            <div className="glass relative aspect-[5/4] overflow-hidden rounded-[2rem] p-3">
              <AnimatePresence mode="popLayout" initial={false}>
                <m.img
                  key={slide.featured_image}
                  src={slide.featured_image}
                  alt={title}
                  fetchPriority="high"
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: DURATION.hero, ease: EASE.in }}
                  className="h-full w-full rounded-3xl object-cover"
                />
              </AnimatePresence>
            </div>
          </Parallax>
          </div>
        </div>
      )}
    </section>
  );
}
