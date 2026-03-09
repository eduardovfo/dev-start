import type { ProgressState } from "@/types";
import { safeGetItem, safeSetItem } from "./localStorage";

const STORAGE_KEY = "dev-start-progress";

const defaultState: ProgressState = {
  completedStepIds: [],
  completedToolIds: [],
  lastUpdated: new Date().toISOString(),
};

export function getProgress(): ProgressState {
  const raw = safeGetItem(STORAGE_KEY);
  if (!raw) return defaultState;
  try {
    const parsed = JSON.parse(raw) as ProgressState;
    return {
      completedStepIds: parsed.completedStepIds ?? [],
      completedToolIds: parsed.completedToolIds ?? [],
      lastUpdated: parsed.lastUpdated ?? defaultState.lastUpdated,
    };
  } catch {
    return defaultState;
  }
}

export function saveProgress(state: ProgressState): void {
  const toSave = {
    ...state,
    lastUpdated: new Date().toISOString(),
  };
  safeSetItem(STORAGE_KEY, JSON.stringify(toSave));
}

export function toggleStep(stepId: string): ProgressState {
  const current = getProgress();
  const completedStepIds = current.completedStepIds.includes(stepId)
    ? current.completedStepIds.filter((id) => id !== stepId)
    : [...current.completedStepIds, stepId];
  const next: ProgressState = {
    ...current,
    completedStepIds,
  };
  saveProgress(next);
  return next;
}

export function toggleTool(toolId: string): ProgressState {
  const current = getProgress();
  const completedToolIds = current.completedToolIds.includes(toolId)
    ? current.completedToolIds.filter((id) => id !== toolId)
    : [...current.completedToolIds, toolId];
  const next: ProgressState = {
    ...current,
    completedToolIds,
  };
  saveProgress(next);
  return next;
}
