"use client";

import { useState } from "react";

import { useAppSelector } from "@/redux/hooks";
import { CONFIG } from "@/global-config";

import { useGetAboutData } from "@/api/about";
import { Markdown } from "@/components/markdown";

// ----------------------------------------------------------------------

const getInitials = (name) => {
  if (!name) return "??";

  return name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
};

// A tall portrait fills the frame. A wide or square image (a logo, say) is shown whole on a soft backdrop.
function Photo({ person }) {
  const [portrait, setPortrait] = useState(true);

  return (
    <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-primary/10 via-canvas to-accent/10 md:aspect-auto md:min-h-[380px]">
      {person.featured_image ? (
        <div className={portrait ? "absolute inset-0" : "absolute inset-0 flex items-center justify-center p-10"}>
          <img
            src={person.featured_image}
            alt={person.name}
            onLoad={(event) => {
              const { naturalWidth, naturalHeight } = event.currentTarget;
              setPortrait(naturalHeight / naturalWidth >= 1.1);
            }}
            className={
              portrait
                ? "h-full w-full object-cover object-top"
                : "h-auto max-h-full w-full max-w-full object-contain"
            }
          />
        </div>
      ) : (
        <div className="absolute inset-0 flex items-center justify-center font-display text-7xl font-extrabold text-primary-ink">
          {getInitials(person.name)}
        </div>
      )}
    </div>
  );
}

export function AboutOwner() {
  const { aboutData } = useGetAboutData();
  const { vendor } = useAppSelector((state) => state.vendor);

  const messages = aboutData?.message || [];
  const appName = vendor?.vendor_name || CONFIG.appName;

  if (!messages.length) return null;

  return (
    <section className="my-10 md:my-14">
      <div className="mx-auto flex max-w-5xl flex-col gap-8 px-4">
        {messages.map((person, index) => (
          <article
            key={person.id}
            className="grid overflow-hidden rounded-3xl border border-line bg-surface shadow-soft md:grid-cols-[320px_1fr]"
          >
            <Photo person={person} />

            <div className="flex flex-col justify-center p-6 md:p-10">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary-ink">
                {index === 0 ? "Message from our founder" : "Leadership team"}
              </p>

              <h2 className="mt-3 font-display text-2xl font-extrabold leading-tight text-ink md:text-3xl">
                {person.name || "Team Member"}
              </h2>
              <p className="mt-1 text-sm font-medium text-muted">
                {person.designation || "Leadership"} · {appName}
              </p>

              <div className="my-5 h-px w-16 bg-primary" aria-hidden="true" />

              <Markdown className="text-base leading-8 text-muted">
                {person.message ||
                  person.description ||
                  "Leading with passion and dedication."}
              </Markdown>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
