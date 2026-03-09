"use client";

import { useEffect, useState, useMemo } from "react";
import type { Step, StepSection } from "@/types";
import { getProgress, toggleStep } from "@/lib/storage";
import { StepCard } from "@/components/steps/StepCard";
import { StepProgressBar } from "@/components/steps/StepProgressBar";
import { SectionHeading } from "@/components/ui/SectionHeading";


const SECTION_LABELS: Record<StepSection, string> = {
  environment: "Ambiente",
  validation: "Validação",
  programs: "Programas",
  config: "Configuração",
  run: "Rodar projeto",
  errors: "Erros",
};

const SECTION_ORDER: StepSection[] = [
  "environment",
  "validation",
  "programs",
  "config",
  "run",
  "errors",
];

interface PassoAPassoClientProps {
  steps: Step[];
}

function groupBySection(steps: Step[]): Record<StepSection, Step[]> {
  const grouped = {} as Record<StepSection, Step[]>;
  for (const section of SECTION_ORDER) {
    grouped[section] = [];
  }
  for (const step of steps) {
    grouped[step.section].push(step);
  }
  for (const section of SECTION_ORDER) {
    grouped[section].sort((a, b) => a.order - b.order);
  }
  return grouped;
}

export function PassoAPassoClient({ steps }: PassoAPassoClientProps) {
  const [completedIds, setCompletedIds] = useState<string[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setCompletedIds(getProgress().completedStepIds);
  }, []);

  const bySection = useMemo(() => groupBySection(steps), [steps]);
  const completedCount = completedIds.length;
  const totalCount = steps.length;

  function handleToggle(id: string) {
    const next = toggleStep(id);
    setCompletedIds(next.completedStepIds);
  }

  if (!mounted) {
    return (
      <div className="space-y-6">
        <div className="h-20 animate-pulse rounded-xl bg-slate-200 dark:bg-slate-600" />
        <div className="space-y-8">
          {[1, 2].map((i) => (
            <div key={i}>
              <div className="mb-4 h-6 w-32 animate-pulse rounded bg-slate-200 dark:bg-slate-600" />
              <div className="space-y-4">
                <div className="h-32 animate-pulse rounded-xl bg-slate-200 dark:bg-slate-600" />
                <div className="h-32 animate-pulse rounded-xl bg-slate-200 dark:bg-slate-600" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 sm:space-y-10">
      <StepProgressBar completed={completedCount} total={totalCount} />

      {SECTION_ORDER.map((section) => {
        const sectionSteps = bySection[section];
        if (!sectionSteps.length) return null;

        return (
          <section key={section}>
            <SectionHeading>{SECTION_LABELS[section]}</SectionHeading>
            <ul className="space-y-4 sm:space-y-5">
              {sectionSteps.map((step) => (
                <li key={step.id}>
                  <StepCard
                    step={step}
                    isCompleted={completedIds.includes(step.id)}
                    onToggle={handleToggle}
                    sectionLabel={SECTION_LABELS[step.section]}
                  />
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
