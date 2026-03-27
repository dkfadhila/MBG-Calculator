"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "@/components/theme-toggle";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/references", label: "References" },
  { href: "/price", label: "Price" }
] as const;

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 mx-auto w-full max-w-6xl px-4 py-4 sm:px-6">
      <nav className="flex items-center justify-between rounded-2xl border border-white/40 bg-white/55 px-4 py-3 shadow-soft backdrop-blur-xl transition dark:border-cyan-400/20 dark:bg-slate-900/60">
        <div className="flex items-center gap-4">
          <Link href="/" className="flex items-center gap-3">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 via-blue-500 to-fuchsia-500 text-lg shadow-glow">
              🍽️
            </span>
            <div>
              <p className="font-semibold tracking-tight text-slate-800 dark:text-slate-100">MBG Converter</p>
              <p className="text-xs text-slate-500 dark:text-cyan-200/80">Futuristic budget translator</p>
            </div>
          </Link>
          <div className="hidden items-center gap-2 rounded-full border border-white/45 bg-white/70 p-1 dark:border-cyan-400/20 dark:bg-slate-950/45 md:flex">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                    isActive
                      ? "bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-glow"
                      : "text-slate-600 hover:bg-white dark:text-slate-300 dark:hover:bg-slate-900/70"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
        <ThemeToggle />
      </nav>
      <div className="mt-2 flex items-center gap-2 md:hidden">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-full border px-3 py-1.5 text-xs font-semibold backdrop-blur-xl transition ${
                isActive
                  ? "border-cyan-400/20 bg-gradient-to-r from-cyan-500 to-blue-500 text-white"
                  : "border-white/45 bg-white/70 text-slate-700 dark:border-cyan-400/20 dark:bg-slate-900/65 dark:text-slate-100"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </div>
    </header>
  );
}
