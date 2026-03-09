import type { UsefulCommand, CommandCategory } from "@/types";
import {
  commands,
  COMMAND_CATEGORY_ORDER,
  COMMAND_CATEGORY_LABELS,
} from "@/data/commands";

/**
 * Retorna os comandos úteis.
 * Futuro: aceitar projectId e buscar da API.
 */
export function getCommands(): UsefulCommand[] {
  return commands;
}

export function getCommandCategoryOrder(): CommandCategory[] {
  return COMMAND_CATEGORY_ORDER;
}

export function getCommandCategoryLabels(): Record<CommandCategory, string> {
  return COMMAND_CATEGORY_LABELS;
}
