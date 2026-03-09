"use client";

import type { UsefulCommand } from "@/types";
import { Card } from "@/components/ui/Card";
import { CopyButton } from "@/components/ui/CopyButton";

interface CommandCardProps {
  command: UsefulCommand;
}

export function CommandCard({ command }: CommandCardProps) {
  return (
    <Card className="h-full flex flex-col gap-3 transition-shadow duration-200 hover:shadow-md hover:border-slate-300 dark:hover:border-slate-600">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 flex-1">
          <h3 className="font-semibold text-slate-800 dark:text-slate-100">
            {command.title}
          </h3>
          <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            {command.description}
          </p>
        </div>
        <CopyButton
          text={command.command}
          label="Copiar"
          className="shrink-0 self-start sm:self-center"
        />
      </div>
      <div className="mt-auto flex items-center gap-2 rounded-lg bg-slate-100 px-3 py-2 text-sm text-slate-700 dark:bg-slate-700 dark:text-slate-300">
        <span className="text-slate-500 dark:text-slate-400" aria-hidden>
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 18l-6-6 6-6" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 6l6 6-6 6" />
          </svg>
        </span>
        <code className="break-all font-mono text-sm">{command.command}</code>
      </div>
    </Card>
  );
}
