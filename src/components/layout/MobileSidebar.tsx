 "use client";
import { useUI } from "./UIContext";
import { navItems } from "./nav-config";
import { NavLink } from "./NavLink";
 
export function MobileSidebar() {
  const { sidebarOpen, closeSidebar } = useUI();
 
  return (
    <>
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-50 md:hidden"
          aria-hidden={!sidebarOpen}
          role="dialog"
        >
          <div
            className="absolute inset-0 bg-black/30 backdrop-blur-sm"
            onClick={closeSidebar}
          />
          <aside
            className="absolute left-0 top-0 h-full w-[240px] border-r border-slate-200 bg-white p-4 shadow-lg transition-all duration-200 ease-in-out dark:border-slate-700 dark:bg-slate-900"
          >
            <button
              type="button"
              onClick={closeSidebar}
              className="mb-3 inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-700"
              aria-label="Fechar menu"
            >
              <span aria-hidden>✖</span> Fechar
            </button>
            <nav className="flex flex-col gap-1">
              {navItems.map((item) => (
                <NavLink
                  key={item.href}
                  href={item.href}
                  label={item.label}
                  icon={item.icon}
                  onClick={closeSidebar}
                />
              ))}
            </nav>
          </aside>
        </div>
      )}
    </>
  );
}
