"use client";

// The header every inner page opens with, in the same style as the Home hero.

import { SmokeBackground } from "@/components/motion";

// ----------------------------------------------------------------------

export function PageHero({ eyebrow, title, description, chips, children }) {
  const words = String(title).split(" ");
  // The last word carries the gradient; a single word keeps the plain ink colour
  const head = words.length > 1 ? words.slice(0, -1).join(" ") : words[0];
  const tail = words.length > 1 ? words.at(-1) : "";

  return (
    <section className="relative isolate px-4 py-10 text-center md:py-14">
      <SmokeBackground className="fade-edges -z-10" />

      <div className="mx-auto max-w-3xl">
        {eyebrow && <p className="rise font-script text-2xl text-accent md:text-3xl">{eyebrow}</p>}

        <h1 className="rise font-display text-4xl font-extrabold tracking-tight text-ink md:text-5xl">
          {head}
          {tail && " "}
          {tail && <span className="text-gradient inline-block pb-1">{tail}</span>}
        </h1>

        {description && (
          <div className="rise mx-auto mt-4 max-w-2xl text-muted md:text-lg" style={{ animationDelay: "90ms" }}>
            {description}
          </div>
        )}

        {chips && (
          <ul className="rise mt-6 flex flex-wrap justify-center gap-2" style={{ animationDelay: "160ms" }}>
            {chips.map((chip) => (
              <li key={chip} className="glass rounded-full px-4 py-2 text-sm font-medium text-ink">
                {chip}
              </li>
            ))}
          </ul>
        )}
      </div>

      {children}
    </section>
  );
}
