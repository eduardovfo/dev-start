"use client";

import { useState } from "react";
import type { CommonError } from "@/types";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

interface ErrorCardProps {
  error: CommonError;
  categoryLabel: string;
}

export function ErrorCard({ error, categoryLabel }: ErrorCardProps) {
  const [open, setOpen] = useState(false);

  return (
    <Card className="overflow-hidden border-l-4 border-l-blue-600 dark:border-l-blue-500">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="flex w-full items-start justify-between gap-3 text-left focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-slate-800"
        aria-expanded={open}
      >
        <div className="min-w-0 flex-1">
          <h3 className="font-semibold text-slate-800 dark:text-slate-100">
            {error.title}
          </h3>
          <Badge variant="default" className="mt-1.5">
            {categoryLabel}
          </Badge>
        </div>
        <span
          className="shrink-0 text-slate-400 transition-transform duration-200"
          aria-hidden
          style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)" }}
        >
          <svg
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </span>
      </button>

      {open && (
        <div className="mt-4 border-t border-slate-200 pt-4 dark:border-slate-600">
          <div className="space-y-4">
            <div>
              <span className="text-xs font-medium uppercase text-slate-500 dark:text-slate-400">
                Causa
              </span>
              <p className="mt-1 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {error.cause}
              </p>
            </div>
            <div>
              <span className="text-xs font-medium uppercase text-emerald-700 dark:text-emerald-400">
                Solução (passos)
              </span>
              <ol className="mt-2 list-inside list-decimal space-y-1.5 rounded-lg bg-emerald-50/80 p-3 dark:bg-emerald-900/20">
                {error.solutionSteps.map((step, i) => (
                  <li
                    key={i}
                    className="text-sm leading-relaxed text-slate-700 dark:text-slate-300"
                  >
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      )}
    </Card>
  );
}
