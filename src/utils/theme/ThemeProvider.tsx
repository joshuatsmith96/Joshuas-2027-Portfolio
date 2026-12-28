// src/ThemeProvider.tsx
import { useEffect, useState, type ReactNode } from "react";
import { THEMES, ThemeContext, type Theme } from "./theme";

function getStoredTheme(): Theme {
  const stored = localStorage.getItem("theme");
  return THEMES.find((t) => t === stored) ?? "system";
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(getStoredTheme);

  useEffect(() => {
    localStorage.setItem("theme", theme);

    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const apply = () => {
      const isDark = theme === "dark" || (theme === "system" && media.matches);
      document.documentElement.classList.toggle("dark", isDark);
    };

    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}