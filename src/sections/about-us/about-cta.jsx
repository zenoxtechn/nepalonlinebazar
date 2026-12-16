"use client";

import Link from "next/link";

import { paths } from "@/routes/paths";
import { Iconify } from "@/components/iconify";

// ----------------------------------------------------------------------

const PERKS = [
  { icon: "solar:shield-check-bold-duotone", text: "Secure payment" },
  { icon: "solar:delivery-bold-duotone", text: "Fast delivery" },
  { icon: "solar:refresh-circle-bold-duotone", text: "Easy returns" },
];

export function AboutCta() {
  return (
    <section className="mb-8 mt-10 md:mb-14 md:mt-16">
      <div className="mx-auto max-w-6xl px-4">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-primary to-secondary px-6 py-12 text-center text-on-primary shadow-soft md:px-16 md:py-16">
          {/* Soft light and a fine grid for depth */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 -top-24 size-80 rounded-full bg-white/15 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 -right-16 size-96 rounded-full bg-accent/30 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.08]"
            style={{
              backgroundImage:
                "linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)",
              backgroundSize: "44px 44px",
            }}
          />

          <div className="relative mx-auto flex max-w-2xl flex-col items-center gap-5">
            <p className="text-xs font-bold uppercase tracking-[0.3em] opacity-80">Start today</p>

            <h2 className="font-display text-3xl font-extrabold leading-tight tracking-tight md:text-5xl">
              Ready to start shopping?
            </h2>

            <p className="max-w-lg text-base leading-8 opacity-90 md:text-lg">
              Explore our products, or contact us if you need help finding something.
            </p>

            <div className="mt-2 flex flex-col gap-3 sm:flex-row">
              <Link
                href={paths.category}
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-slate-900 shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
              >
                Browse products
                <Iconify
                  icon="solar:arrow-right-bold"
                  width={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>

              <Link
                href={paths.auth.signUp}
                className="inline-flex items-center justify-center rounded-full border border-white/50 bg-white/10 px-7 py-3.5 text-sm font-bold backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/20"
              >
                Create account
              </Link>
            </div>

            <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-white/20 pt-6 text-sm font-medium opacity-90">
              {PERKS.map((perk) => (
                <li key={perk.text} className="flex items-center gap-2">
                  <Iconify icon={perk.icon} width={18} />
                  {perk.text}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
