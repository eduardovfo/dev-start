"use client";

import type { Step } from "@/types";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { StepCommandBlock } from "./StepCommandBlock";

interface StepCardProps {
  step: Step;
  isCompleted: boolean;
  onToggle: (stepId: string) => void;
  sectionLabel: string;
}

function getCommands(step: Step): string[] {
  if (step.commands?.length) return step.commands;
  if (step.command) return [step.command];
  return [];
}

function getLinks(step: Step): { label: string; url: string }[] {
  if (step.links?.length) return step.links;
  if (step.link) return [{ label: "Link útil", url: step.link }];
  return [];
}

export function StepCard({
  step,
  isCompleted,
  onToggle,
  sectionLabel,
}: StepCardProps) {
  const commands = getCommands(step);
  const links = getLinks(step);

  return (
    <Card
      className={`${isCompleted ? "border-primary-200 dark:border-primary-800" : ""} transition hover:bg-slate-50 hover:shadow-sm hover:border-slate-300 dark:hover:bg-slate-700/40 dark:hover:border-slate-600`}
    >
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <Badge variant="default" className="shrink-0">
            {sectionLabel}
          </Badge>
          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              checked={isCompleted}
              onChange={() => onToggle(step.id)}
              className="h-5 w-5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
              aria-label={`Marcar "${step.title}" como ${isCompleted ? "não concluído" : "concluído"}`}
            />
            <span className="text-sm font-medium text-slate-600 dark:text-slate-400">
              {isCompleted ? "Concluído" : "Marcar como concluído"}
            </span>
          </label>
        </div>

        <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100">
          {step.title}
        </h3>

        <p className="text-sm text-slate-600 dark:text-slate-400">
          {step.description}
        </p>

        {commands.length > 0 && (
          <div className="space-y-3">
            <span className="text-xs font-medium uppercase text-slate-500 dark:text-slate-400">
              Comandos
            </span>
            <div className="space-y-2">
              {commands.map((cmd, i) => (
                <StepCommandBlock key={i} command={cmd} />
              ))}
            </div>
          </div>
        )}

        {links.length > 0 && (
          <div className="space-y-2">
            <span className="text-xs font-medium uppercase text-slate-500 dark:text-slate-400">
              Links úteis
            </span>
            <ul className="flex flex-wrap gap-2">
              {links.map((l) => (
                <li key={l.url}>
                  <a
                    href={l.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-primary-600 hover:underline dark:text-primary-400"
                  >
                    {l.label} →
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}

        {step.notes && (
          <div className="rounded-lg border border-amber-200 bg-amber-50/80 p-3 dark:border-amber-800 dark:bg-amber-900/20">
            <span className="text-xs font-medium uppercase text-amber-700 dark:text-amber-400">
              Observação
            </span>
            <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
              {step.notes}
            </p>
          </div>
        )}
      </div>
    </Card>
  );
}
