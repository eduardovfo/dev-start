 import { CopyButton } from "@/components/ui/CopyButton";
 
 interface ChecklistOptionProps {
  id: string;
  categoryId: string;
  name: string;
  command: string;
  checked: boolean;
  onSelect: (optionId: string) => void;
}
 
 export function ChecklistOption({ id, categoryId, name, command, checked, onSelect }: ChecklistOptionProps) {
  return (
    <label className="flex cursor-pointer items-start justify-between gap-3 rounded-lg border border-slate-200 bg-white p-3 transition-all hover:bg-slate-50 hover:shadow-sm dark:border-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700">
      <div className="flex items-start gap-3">
        <input
          type="radio"
          name={`checklist-category-${categoryId}`}
          checked={checked}
          onChange={() => onSelect(id)}
          className="mt-1 h-4 w-4 shrink-0 rounded-full border-slate-300 text-emerald-600 focus:ring-emerald-500"
          aria-label={`Selecionar ${name}`}
        />
        <div className="min-w-0">
          <h4 className="font-medium text-slate-800 dark:text-slate-100">{name}</h4>
          <div className="mt-1.5 flex items-center gap-2 rounded-lg bg-slate-100 px-3 py-2 text-sm text-slate-700 dark:bg-slate-700 dark:text-slate-300">
            <span className="text-slate-500 dark:text-slate-400" aria-hidden>
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 18l-6-6 6-6" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 6l6 6-6 6" />
              </svg>
            </span>
            <code className="break-all font-mono text-xs">{command}</code>
          </div>
        </div>
      </div>
      <div className="flex h-full items-center">
        <CopyButton text={command} label="Copiar" />
      </div>
    </label>
  );
 }
