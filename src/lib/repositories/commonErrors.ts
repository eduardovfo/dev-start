import type { CommonError, ErrorCategory } from "@/types";
import {
  commonErrors,
  ERROR_CATEGORY_ORDER,
  ERROR_CATEGORY_LABELS,
} from "@/data/errors";

/**
 * Retorna os erros comuns.
 * Futuro: aceitar projectId e buscar da API.
 */
export function getCommonErrors(): CommonError[] {
  return commonErrors;
}

export function getErrorCategoryOrder(): ErrorCategory[] {
  return ERROR_CATEGORY_ORDER;
}

export function getErrorCategoryLabels(): Record<ErrorCategory, string> {
  return ERROR_CATEGORY_LABELS;
}
