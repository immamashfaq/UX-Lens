"use client";

import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";
import { getSavedTheme, applyTheme, Theme } from "@/lib/theme";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setTheme(getSavedTheme());
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
    applyTheme(nextTheme);
  };

  if (!mounted) {
    return (
      <div className="w-10 h-10 rounded-full border border-border-editorial bg-surface/50 animate-pulse" />
    );
  }

  return (
    <button
      onClick={toggleTheme}
      className="p-2 rounded-full border border-border-editorial bg-surface hover:bg-surface-hover text-ink transition-colors duration-200 focus:outline-none aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}"
      aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
    >
      {theme === "light" ? (
        <Moon className="w-5 h-5 text-ink-muted hover:text-ink transition-colors" />
      ) : (
        <Sun className="w-5 h-5 text-ink-muted hover:text-ink transition-colors" />
      )}
    </button>
  );
}
