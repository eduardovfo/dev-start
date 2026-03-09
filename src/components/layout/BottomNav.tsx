"use client";

import { NavLink } from "./NavLink";
import { navItems } from "./nav-config";

export function BottomNav() {
  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-around border-t border-slate-200 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur dark:border-slate-700 dark:bg-slate-900/95 md:hidden"
      aria-label="Navegação mobile"
    >
      {navItems.map((item) => (
        <NavLink
          key={item.href}
          href={item.href}
          label={item.label}
          className="min-w-0 flex-1 flex-col items-center justify-center gap-0.5 py-3.5 text-xs"
        />
      ))}
    </nav>
  );
}
