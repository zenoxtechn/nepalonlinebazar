"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

import { themeConfig } from "./theme-config";

// ----------------------------------------------------------------------

// Dark mode is a "dark" class on <html>. Colours for it live in dark-mode.css.
const ColorModeContext = createContext({ mode: "light", setMode: () => {} });

export const useColorMode = () => useContext(ColorModeContext);

export function ThemeProvider({
  children,
  defaultMode = themeConfig.defaultMode,
  modeStorageKey = themeConfig.modeStorageKey,
}) {
  const [mode, setModeState] = useState(defaultMode);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      setModeState(window.localStorage.getItem(modeStorageKey) || defaultMode);
    } catch {
      // storage can be blocked; keep the default
    }
    setReady(true);
  }, [defaultMode, modeStorageKey]);

  useEffect(() => {
    // wait for the saved choice, so the class set before paint is not undone
    if (!ready) return undefined;

    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const apply = () => {
      const dark = mode === "dark" || (mode === "system" && media.matches);
      document.documentElement.classList.toggle("dark", dark);
    };

    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, [mode, ready]);

  const setMode = useCallback(
    (value) => {
      setModeState(value);
      try {
        window.localStorage.setItem(modeStorageKey, value);
      } catch {
        // storage can be blocked; the choice lasts for this visit
      }
    },
    [modeStorageKey]
  );

  const value = useMemo(() => ({ mode, setMode }), [mode, setMode]);

  return <ColorModeContext.Provider value={value}>{children}</ColorModeContext.Provider>;
}
