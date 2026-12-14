"use client";

import { useEffect, useState } from "react";
import Switch from "@/components/ui/star-wars-toggle-switch";

type Theme = "dark" | "light";

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    const saved = localStorage.getItem("theme") as Theme | null;
    const initial: Theme =
      saved === "light" || saved === "dark"
        ? saved
        : document.documentElement.getAttribute("data-theme") === "light"
          ? "light"
          : "dark";
    applyTheme(initial);
    setTheme(initial);
  }, []);

  const applyTheme = (next: Theme) => {
    const root = document.documentElement;
    root.setAttribute("data-theme", next);
    root.classList.toggle("light", next === "light");
    root.classList.toggle("dark", next === "dark");
    localStorage.setItem("theme", next);
  };

  const handleToggle = (isDark: boolean) => {
    const next: Theme = isDark ? "dark" : "light";
    applyTheme(next);
    setTheme(next);
  };

  return (
    <div className="flex items-center pt-1.5">
      <Switch
        checked={theme === "dark"}
        onChange={handleToggle}
        size={5.5}
        ariaLabel={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
        title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      />
    </div>
  );
}
