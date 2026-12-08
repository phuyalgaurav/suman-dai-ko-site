"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

function subscribe(update: () => void) {
  window.addEventListener("portfolio-theme", update);
  return () => window.removeEventListener("portfolio-theme", update);
}

function readTheme() {
  return document.documentElement.dataset.theme === "dark";
}

export function ThemeToggle() {
  const dark = useSyncExternalStore(subscribe, readTheme, () => false);
  function toggle() {
    const theme = readTheme() ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("suman-theme", theme);
    } catch {
      // The theme still applies to this page when storage is unavailable.
    }
    window.dispatchEvent(new Event("portfolio-theme"));
  }

  return (
    <button
      className="icon-button theme-toggle"
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
    >
      {dark ? <Sun key="sun" aria-hidden="true" size={19} /> : <Moon key="moon" aria-hidden="true" size={18} />}
    </button>
  );
}
