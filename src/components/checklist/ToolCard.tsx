"use client";

import type { Tool, InstallMethodType } from "@/types";
import { Card } from "@/components/ui/Card";
import { CopyButton } from "@/components/ui/CopyButton";
import { StatusBadge } from "@/components/ui/StatusBadge";

const METHOD_LABELS: Record<InstallMethodType, string> = {
  winget: "Winget",
  choco: "Chocolatey",
  npm: "npm",
  manual: "Manual",
};

interface ToolCardProps {
  tool: Tool;
  isCompleted: boolean;
  onToggle: (toolId: string) => void;
  categoryLabel: string;
  recommended?: boolean;
  recommendedLabel?: string;
}

export function ToolCard({
  tool,
  isCompleted,
  onToggle,
  categoryLabel,
  recommended = false,
  recommendedLabel,
}: ToolCardProps) {
  return (
    <Card
      className={`${isCompleted ? "border-primary-200 dark:border-primary-800" : ""} ${recommended ? "border-l-emerald-500 dark:border-l-emerald-400" : ""} h-full flex flex-col`}
    >
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <StatusBadge status={isCompleted ? "completed" : "pending"} />
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {categoryLabel}
              </span>
              {!tool.required && (
                <span className="text-xs text-slate-400 dark:text-slate-500">
                  (Opcional)
                </span>
              )}
              {recommended && (
                <span className="rounded bg-emerald-50 px-1.5 py-0.5 text-xs font-medium text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300">
                  {recommendedLabel ?? "Recomendado para seu perfil"}
                </span>
              )}
            </div>
            <label className="mt-2 flex cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                checked={isCompleted}
                onChange={() => onToggle(tool.id)}
                className="mt-1 h-5 w-5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                aria-label={`Marcar ${tool.name} como ${isCompleted ? "não concluído" : "concluído"}`}
              />
              <div>
                <h3 className="font-semibold text-slate-800 dark:text-slate-100">
                  {tool.name}
                </h3>
                <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-400">
                  {tool.description}
                </p>
              </div>
            </label>
          </div>
        </div>

        <div className="space-y-3">
          {tool.installMethods.map((method) => (
            <div
              key={`${method.type}-${method.command}`}
              className="rounded-lg bg-slate-100 p-3 dark:bg-slate-700/50"
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                  {METHOD_LABELS[method.type]}
                </span>
                {method.recommended && (
                  <span className="rounded bg-primary-100 px-1.5 py-0.5 text-xs font-medium text-primary-700 dark:bg-primary-900/50 dark:text-primary-300">
                    Recomendado
                  </span>
                )}
              </div>
              <div className="mt-1 flex items-center gap-2">
                <span className="text-slate-500 dark:text-slate-400" aria-hidden>
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 18l-6-6 6-6" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 6l6 6-6 6" />
                  </svg>
                </span>
                <code className="block break-all font-mono text-sm text-slate-700 dark:text-slate-300">
                  {method.command}
                </code>
              </div>
              <CopyButton
                text={method.command}
                label="Copiar comando"
                className="mt-2"
              />
            </div>
          ))}
        </div>

        {tool.validationCommand && (
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Validar: <code className="rounded bg-slate-200 px-1 dark:bg-slate-600">{tool.validationCommand}</code>
          </p>
        )}

        {tool.notes && tool.notes.length > 0 && (
          <ul className="list-inside list-disc text-sm text-slate-600 dark:text-slate-400">
            {tool.notes.map((note, i) => (
              <li key={i}>{note}</li>
            ))}
          </ul>
        )}

        {tool.link && (
          <a
            href={tool.link}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-primary-600 hover:underline dark:text-primary-400"
          >
            Site oficial →
          </a>
        )}
      </div>
    </Card>
  );
}
