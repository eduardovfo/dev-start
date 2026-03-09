"use client";

import { NavLink } from "./NavLink";
import { navItems } from "./nav-config";
import { useUI } from "./UIContext";

export function Sidebar() {
  const { sidebarCollapsed, toggleSidebarCollapsed } = useUI();
  const widthClass = sidebarCollapsed ? "md:w-[72px]" : "md:w-[240px]";
  const showLabel = !sidebarCollapsed;

  return (
    <aside
      className={`hidden shrink-0 border-r border-slate-200 bg-white transition-all duration-200 ease-in-out dark:border-slate-700 dark:bg-slate-900/50 md:block ${widthClass}`}
      aria-label="Navegação principal"
    >
      <div className="sticky top-14 flex h-[calc(100vh-3.5rem)] flex-col p-3">
        <button
          type="button"
          onClick={toggleSidebarCollapsed}
          className="mb-2 inline-flex items-center justify-center rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-slate-100 active:bg-blue-50 dark:text-slate-300 dark:hover:bg-slate-700"
          aria-label={sidebarCollapsed ? "Expandir sidebar" : "Colapsar sidebar"}
        >
          {sidebarCollapsed ? "»" : "«"}
        </button>
        <nav className="flex flex-col gap-1">
          {navItems.map((item) => (
            <NavLink
              key={item.href}
              href={item.href}
              label={item.label}
              icon={item.icon}
              showLabel={showLabel}
              className={showLabel ? "" : "justify-center"}
            />
          ))}
        </nav>
      </div>
    </aside>
  );
}
