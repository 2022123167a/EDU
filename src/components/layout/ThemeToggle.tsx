"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

interface ThemeToggleProps {
  lightLabel: string;
  darkLabel: string;
}

export function ThemeToggle({ lightLabel, darkLabel }: ThemeToggleProps) {
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggle = () => {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    setIsDark(next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      // ignore storage errors
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? lightLabel : darkLabel}
      title={isDark ? lightLabel : darkLabel}
      className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#E2E8F0] bg-white text-[#16325C] transition-colors hover:border-[#1E40AF]/40 hover:bg-[#F8FAFC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16325C]/25 dark:border-[#1E293B] dark:bg-[#111C33] dark:text-[#F8FAFC] dark:hover:border-[#F59E0B]/50 dark:hover:bg-[#172542] cursor-pointer"
    >
      {mounted ? (
        isDark ? (
          <Sun className="h-4 w-4 text-[#F59E0B]" />
        ) : (
          <Moon className="h-4 w-4 text-[#16325C]" />
        )
      ) : (
        <Moon className="h-4 w-4 opacity-60" />
      )}
    </button>
  );
}
