import type { Tool, ToolCategory } from "@/types";
import { tools, TOOL_CATEGORY_ORDER, TOOL_CATEGORY_LABELS } from "@/data/tools";

/**
 * Retorna as ferramentas do onboarding.
 * Futuro: aceitar projectId/teamId e buscar da API.
 */
export function getTools(): Tool[] {
  return tools;
}

export function getToolCategoryOrder(): ToolCategory[] {
  return TOOL_CATEGORY_ORDER;
}

export function getToolCategoryLabels(): Record<ToolCategory, string> {
  return TOOL_CATEGORY_LABELS;
}
