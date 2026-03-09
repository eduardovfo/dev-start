"use client";

import { CopyButton } from "@/components/ui/CopyButton";

interface StepCommandBlockProps {
  command: string;
  className?: string;
}

export function StepCommandBlock({
  command,
  className = "",
}: StepCommandBlockProps) {
  return (
    <div className={`flex flex-col gap-2 rounded-lg bg-slate-100 p-3 dark:bg-slate-700/50 ${className}`}>
      <div className="flex items-center gap-2">
        <span className="text-slate-500 dark:text-slate-400" aria-hidden>
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 18l-6-6 6-6" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 6l6 6-6 6" />
          </svg>
        </span>
        <code className="break-all font-mono text-sm text-slate-700 dark:text-slate-300">{command}</code>
      </div>
      <CopyButton text={command} label="Copiar" />
    </div>
  );
}
