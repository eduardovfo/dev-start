 "use client";
import { useEffect, useState } from "react";
import type { ChecklistCategory } from "@/types";
 
 type ChecklistSelections = Record<string, string | null>;
 const STORAGE_KEY = "devstart_checklist";
 
 export function useChecklist(categories: ChecklistCategory[]) {
  const [selections, setSelections] = useState<ChecklistSelections>({});
 
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? (JSON.parse(raw) as ChecklistSelections) : {};
      const initial: ChecklistSelections = {};
      for (const cat of categories) {
        initial[cat.id] = parsed[cat.id] ?? null;
      }
      setSelections(initial);
    } catch {
      const initial: ChecklistSelections = {};
      for (const cat of categories) initial[cat.id] = null;
      setSelections(initial);
    }
  }, [categories]);
 
  function selectOption(categoryId: string, optionId: string) {
    const next = { ...selections, [categoryId]: optionId };
    setSelections(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {}
  }
 
  const completedCount = Object.values(selections).filter((v) => !!v).length;
 
  return { selections, selectOption, completedCount };
}
