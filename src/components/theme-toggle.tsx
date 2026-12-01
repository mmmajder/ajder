"use client";

import { Moon, Sun } from "lucide-react";

const storageKey = "ajder-theme";

export function ThemeToggle({ className = "" }: { className?: string }) {
  const toggleTheme = () => {
    const root = document.documentElement;
    const nextTheme = root.dataset.theme === "light" ? "dark" : "light";

    root.dataset.theme = nextTheme;
    root.style.colorScheme = nextTheme;
    try {
      window.localStorage.setItem(storageKey, nextTheme);
    } catch {
      // The theme still changes for this session when storage is unavailable.
    }
  };

  return (
    <button
      className={`theme-toggle ${className}`.trim()}
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle color theme"
      title="Toggle color theme"
    >
      <Sun className="theme-icon theme-icon-sun" aria-hidden="true" size={18} />
      <Moon className="theme-icon theme-icon-moon" aria-hidden="true" size={18} />
    </button>
  );
}
