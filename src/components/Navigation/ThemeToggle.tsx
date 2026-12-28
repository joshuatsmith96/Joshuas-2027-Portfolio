// src/ThemeToggle.tsx
import { Moon, Sun } from "lucide-react";
import { useTheme } from "../../utils/theme/theme";

export function ThemeToggle() {
  const { setTheme } = useTheme();

  const toggle = () => {
    const isDark = document.documentElement.classList.contains("dark");
    setTheme(isDark ? "light" : "dark");
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle dark mode"
      className="inline-flex h-8 w-16 cursor-pointer items-center rounded-full bg-sky-200 p-1 transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 dark:bg-slate-700"
    >
      <span className="flex size-6 items-center justify-center rounded-full bg-white shadow transition duration-300 dark:translate-x-8 dark:bg-slate-900">
        <Sun className="size-4 text-amber-500 dark:hidden" />
        <Moon className="hidden size-4 text-sky-200 dark:block" />
      </span>
    </button>
  );
}