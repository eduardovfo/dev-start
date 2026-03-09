"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getProgress } from "@/lib/storage";
import { getOverallPercentage } from "@/lib/progress";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { getChecklistCategories } from "@/lib/repositories";
import { useChecklist } from "@/hooks/useChecklist";

interface HomeProgressProps {
  totalSteps: number;
  totalCategories: number;
}

export function HomeProgress({ totalSteps, totalCategories }: HomeProgressProps) {
  const [percentage, setPercentage] = useState(0);
  const [completed, setCompleted] = useState(0);
  const [mounted, setMounted] = useState(false);
  const categories = getChecklistCategories();
  const { completedCount } = useChecklist(categories);

  useEffect(() => {
    setMounted(true);
    const state = getProgress();
    const total = totalSteps + totalCategories;
    setCompleted(state.completedStepIds.length + completedCount);
    setPercentage(Math.round(((state.completedStepIds.length + completedCount) / total) * 100));
  }, [totalSteps, totalCategories, completedCount]);

  if (!mounted) {
    return (
      <Card className="animate-pulse">
        <div className="h-6 w-32 rounded bg-slate-200 dark:bg-slate-600" />
        <div className="mt-3 h-3 w-full rounded bg-slate-200 dark:bg-slate-600" />
      </Card>
    );
  }

  const total = totalSteps + totalCategories;

  return (
    <Card className="border-primary-100 dark:border-primary-900/50">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-semibold text-slate-800 dark:text-slate-100">
            Seu progresso
          </h2>
        </div>
        <Link href="/checklist">
          <Button variant="secondary" size="sm">
            Ver checklist
          </Button>
        </Link>
      </div>
      <div className="mt-4">
        <div className="flex items-center justify-between">
          <span className="text-sm text-slate-600 dark:text-slate-400">
            {completed} / {total} concluídos
          </span>
          <span className="text-sm text-slate-500 dark:text-slate-400">
            {percentage}% completo
          </span>
        </div>
        <ProgressBar value={completed} max={total} className="mt-2" />
      </div>
    </Card>
  );
}
