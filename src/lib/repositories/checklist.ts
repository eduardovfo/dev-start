 import { checklistCategories } from "@/data/checklistCategories";
 import type { ChecklistCategory } from "@/types";
 
 export function getChecklistCategories(): ChecklistCategory[] {
  return checklistCategories;
}
