"use client";

import { Card } from "@/components/ui/Card";
import { ProgressBar } from "@/components/ui/ProgressBar";

interface StepProgressBarProps {
  completed: number;
  total: number;
  className?: string;
}

export function StepProgressBar({
  completed,
  total,
  className = "",
}: StepProgressBarProps) {
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <Card className={className}>
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
          <span className="text-slate-900 dark:text-white">{completed}</span>
          {" de "}
          <span className="text-slate-900 dark:text-white">{total}</span>
          {" etapas concluídas"}
        </p>
        <span className="text-sm text-slate-500 dark:text-slate-400">
          {percentage}%
        </span>
      </div>
      <ProgressBar value={completed} max={total} className="mt-3" />
    </Card>
  );
}
