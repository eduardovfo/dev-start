 import type { ChecklistCategory } from "@/types";
 import { Card } from "@/components/ui/Card";
 import { ChecklistOption } from "./ChecklistOption";
 
 interface ChecklistCategoryProps {
  category: ChecklistCategory;
  selectedOptionId: string | null;
  onSelect: (optionId: string) => void;
}
 
 export function ChecklistCategory({ category, selectedOptionId, onSelect }: ChecklistCategoryProps) {
  const isCompleted = !!selectedOptionId;
 
  return (
    <Card className={`${isCompleted ? "border-primary-200 dark:border-primary-800" : ""} h-full`}>
      <div className="flex flex-col gap-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100">{category.title}</h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{category.description}</p>
          </div>
          {isCompleted && (
            <span className="rounded bg-emerald-50 px-2 py-1 text-xs font-medium text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300">
              Concluída
            </span>
          )}
        </div>
        <div className="space-y-2">
          {category.options.map((opt) => (
            <ChecklistOption
              key={opt.id}
              id={opt.id}
              categoryId={category.id}
              name={opt.name}
              command={opt.command}
              checked={selectedOptionId === opt.id}
              onSelect={onSelect}
            />
          ))}
        </div>
      </div>
    </Card>
  );
 }
