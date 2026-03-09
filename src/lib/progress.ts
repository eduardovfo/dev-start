import type { ProgressState } from "@/types";

export function getOverallPercentage(
  state: ProgressState,
  totalSteps: number,
  totalTools: number
): number {
  const total = totalSteps + totalTools;
  if (total === 0) return 0;
  const completed =
    state.completedStepIds.length + state.completedToolIds.length;
  return Math.round((completed / total) * 100);
}
