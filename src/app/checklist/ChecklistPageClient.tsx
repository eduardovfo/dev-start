"use client";

import { useMemo, useState, useEffect } from "react";
import type { ChecklistCategory } from "@/types";
import { ChecklistCategory as CategoryCard } from "@/components/checklist/ChecklistCategory";
import { EmptyState } from "@/components/ui/EmptyState";
import { useChecklist } from "@/hooks/useChecklist";
import { getProgress } from "@/lib/storage";

const ALL_CATEGORIES = "all";

interface ChecklistPageClientProps {
  categories: ChecklistCategory[];
}

export function ChecklistPageClient({ categories }: ChecklistPageClientProps) {
  const { selections, selectOption } = useChecklist(categories);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const filteredCategories = useMemo(() => categories, [categories]);

  function handleSelect(categoryId: string, optionId: string) {
    selectOption(categoryId, optionId);
  }

  if (!mounted) {
    return (
      <div className="space-y-4">
        <div className="h-10 w-full rounded-lg bg-slate-200 dark:bg-slate-600" />
        <div className="grid gap-4 sm:grid-cols-2">
          {categories.slice(0, 4).map((t) => (
            <div
              key={t.id}
              className="h-40 animate-pulse rounded-xl bg-slate-200 dark:bg-slate-600"
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {filteredCategories.length === 0 ? (
        <EmptyState message="Nenhuma categoria encontrada." />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
          {filteredCategories.map((cat) => (
            <div key={cat.id} className="h-full">
              <CategoryCard
                category={cat}
                selectedOptionId={selections[cat.id] ?? null}
                onSelect={(optId) => handleSelect(cat.id, optId)}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
