 "use client";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
 
interface UIState {
  sidebarCollapsed: boolean;
  setSidebarCollapsed: (v: boolean) => void;
  toggleSidebarCollapsed: () => void;
  sidebarOpen: boolean;
  openSidebar: () => void;
  closeSidebar: () => void;
}
 
const UIContext = createContext<UIState | undefined>(undefined);
 
export function UIProvider({ children }: { children: ReactNode }) {
  const [sidebarCollapsed, setSidebarCollapsedState] = useState<boolean>(false);
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
 
  useEffect(() => {
    try {
      const saved = localStorage.getItem("sidebarCollapsed");
      if (saved !== null) {
        setSidebarCollapsedState(saved === "true");
      }
    } catch {}
  }, []);
 
  function setSidebarCollapsed(v: boolean) {
    setSidebarCollapsedState(v);
    try {
      localStorage.setItem("sidebarCollapsed", v ? "true" : "false");
    } catch {}
  }
 
  function toggleSidebarCollapsed() {
    setSidebarCollapsed(!sidebarCollapsed);
  }
 
  function openSidebar() {
    setSidebarOpen(true);
  }
  function closeSidebar() {
    setSidebarOpen(false);
  }
 
  return (
    <UIContext.Provider
      value={{
        sidebarCollapsed,
        setSidebarCollapsed,
        toggleSidebarCollapsed,
        sidebarOpen,
        openSidebar,
        closeSidebar,
      }}
    >
      {children}
    </UIContext.Provider>
  );
}
 
export function useUI() {
  const ctx = useContext(UIContext);
  if (!ctx) throw new Error("useUI must be used within UIProvider");
  return ctx;
}
