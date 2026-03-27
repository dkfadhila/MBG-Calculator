"use client";

import { motion } from "framer-motion";
import { useTheme } from "@/hooks/use-theme";

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="4" className="stroke-current" strokeWidth="2" />
      <path
        className="stroke-current"
        strokeWidth="2"
        strokeLinecap="round"
        d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"
      />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
      <path
        d="M21 13.5A8.5 8.5 0 1 1 10.5 3 7 7 0 0 0 21 13.5z"
        className="stroke-current"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ThemeToggle() {
  const { theme, mounted, toggleTheme } = useTheme();

  if (!mounted) {
    return <div className="h-10 w-20 rounded-full bg-slate-200/60 dark:bg-slate-700/40" />;
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="relative flex h-10 w-20 items-center rounded-full border border-white/40 bg-white/60 px-1 text-slate-700 shadow-soft backdrop-blur-xl transition hover:scale-[1.02] dark:border-cyan-400/20 dark:bg-slate-900/70 dark:text-cyan-100"
      aria-label="Toggle theme"
    >
      <motion.span
        className="absolute inset-y-1 w-8 rounded-full bg-gradient-to-r from-cyan-400 to-fuchsia-500 shadow-glow"
        animate={{ x: theme === "dark" ? 38 : 2 }}
        transition={{ type: "spring", stiffness: 300, damping: 24 }}
      />
      <span className="relative z-10 ml-1">{theme === "dark" ? <MoonIcon /> : <SunIcon />}</span>
      <span className="relative z-10 ml-auto mr-1">{theme === "dark" ? <SunIcon /> : <MoonIcon />}</span>
    </button>
  );
}
