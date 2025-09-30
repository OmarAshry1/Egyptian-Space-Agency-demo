import { useEffect, useState } from "react";

export type ThemeMode = "light" | "dark";

export function useTheme() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    const stored = localStorage.getItem("egsa-theme");
    if (stored === "light" || stored === "dark") return stored;
    return (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) ? "dark" : "light";
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("egsa-theme", theme);
    // Broadcast theme changes so other hook instances react immediately
    try {
      window.dispatchEvent(new CustomEvent("egsa-theme-changed", { detail: theme }));
    } catch {}
  }, [theme]);

  // Listen for external theme changes (other components or storage)
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === "egsa-theme") {
        const v = e.newValue;
        if (v === "light" || v === "dark") {
          setTheme((t) => (t !== v ? v : t));
        }
      }
    };
    const onCustom = (e: Event) => {
      const detail = (e as CustomEvent).detail as ThemeMode | undefined;
      if (detail === "light" || detail === "dark") {
        setTheme((t) => (t !== detail ? detail : t));
      }
    };
    window.addEventListener("storage", onStorage);
    window.addEventListener("egsa-theme-changed", onCustom as EventListener);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("egsa-theme-changed", onCustom as EventListener);
    };
  }, []);

  const toggle = () => setTheme((t) => (t === "dark" ? "light" : "dark"));

  return { theme, setTheme, toggle };
}


