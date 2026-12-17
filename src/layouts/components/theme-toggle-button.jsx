"use client";

import { Iconify } from "@/components/iconify";
import { useColorMode } from "@/theme/theme-provider";

// ----------------------------------------------------------------------

export function ThemeToggleButton() {
  const { setMode } = useColorMode();

  // Flips whatever is on screen, so every click makes a visible change
  const toggle = () => {
    const root = document.documentElement;
    const dark = !root.classList.contains("dark");
    const apply = () => {
      root.classList.toggle("dark", dark);
      setMode(dark ? "dark" : "light");
    };

    // Crossfades the whole page at once, where the browser supports it
    if (!document.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      apply();
    } else {
      document.startViewTransition(apply);
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch between light and dark mode"
      title="Switch between light and dark mode"
      className="flex shrink-0 cursor-pointer items-center justify-center text-ink lg:size-11 size-9 rounded-full border border-line bg-surface/80 hover:-translate-y-0.5 hover:border-primary"
    >
      {/* The icon follows the page's class, so it is right from the first paint */}
      <span className="flex dark:hidden">
        <Iconify icon="solar:moon-bold-duotone" width={22} />
      </span>
      <span className="hidden dark:flex">
        <Iconify icon="solar:sun-bold-duotone" width={22} />
      </span>
    </button>
  );
}
