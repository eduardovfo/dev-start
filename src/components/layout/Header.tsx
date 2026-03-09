 "use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useUI } from "./UIContext";

export function Header() {
  const [isDark, setIsDark] = useState(false);
  const { openSidebar } = useUI();

  useEffect(() => {
    const saved = typeof window !== "undefined" ? localStorage.getItem("theme") : null;
    const prefersDark =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches;
    const dark = saved === "dark" ? true : saved === "light" ? false : prefersDark;
    setIsDark(dark);
    if (typeof document !== "undefined") {
      document.documentElement.classList.toggle("dark", dark);
    }
  }, []);

  function toggleTheme() {
    const next = !isDark;
    setIsDark(next);
    if (typeof document !== "undefined") {
      document.documentElement.classList.toggle("dark", next);
    }
    if (typeof window !== "undefined") {
      localStorage.setItem("theme", next ? "dark" : "light");
    }
  }

  return (
    <header className="sticky top-0 z-40 h-14 border-b border-slate-200 bg-white/95 backdrop-blur dark:border-slate-700 dark:bg-slate-900/95">
      <div className="relative flex h-full items-center justify-center px-4 md:justify-start md:px-6">
        <button
          type="button"
          onClick={openSidebar}
          className="absolute left-4 inline-flex items-center justify-center rounded-lg px-2.5 py-1.5 text-sm text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-700 md:hidden"
          aria-label="Abrir menu"
        >
          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <Link href="/" aria-label="Dev Start">
          <Image src="/logo.svg" alt="DevStart" width={180} height={40} priority />
        </Link>
        <button
          type="button"
          onClick={toggleTheme}
          className="absolute right-4 inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-sm text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-700 md:static md:ml-auto"
          aria-label={isDark ? "Alternar para modo claro" : "Alternar para modo escuro"}
        >
          {isDark ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-5 w-5"
              aria-hidden
            >
              <path d="M12 3a1 1 0 0 1 1 1v2a1 1 0 1 1-2 0V4a1 1 0 0 1 1-1Zm7 9a1 1 0 0 1 1 1h2a1 1 0 1 1 0 2h-2a1 1 0 1 1-1-1Zm-7 7a1 1 0 0 1 1 1v2a1 1 0 1 1-2 0v-2a1 1 0 0 1 1-1ZM3 12a1 1 0 0 1 1-1H6a1 1 0 1 1 0 2H4a1 1 0 0 1-1-1Zm13.657-7.657a1 1 0 0 1 1.414 1.414l-1.414 1.414a1 1 0 1 1-1.414-1.414l1.414-1.414Zm0 15.314a1 1 0 0 1-1.414 0l-1.414-1.414a1 1 0 1 1 1.414-1.414l1.414 1.414ZM6.343 4.343a1 1 0 0 1 1.414 1.414L6.343 7.171a1 1 0 1 1-1.414-1.414l1.414-1.414Zm0 12.486-1.414 1.414A1 1 0 0 1 3.515 16.83l1.414-1.414a1 1 0 0 1 1.414 1.414Z" />
              <circle cx="12" cy="12" r="4" />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-5 w-5"
              aria-hidden
            >
              <path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 1 0 9.79 9.79Z" />
            </svg>
          )}
          <span className="hidden sm:inline">{isDark ? "Claro" : "Escuro"}</span>
        </button>
      </div>
    </header>
  );
}
