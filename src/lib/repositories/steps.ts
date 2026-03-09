import type { Step } from "@/types";
import { steps } from "@/data/steps";

/**
 * Retorna as etapas do passo a passo.
 * Futuro: aceitar projectId e buscar da API.
 */
export function getSteps(): Step[] {
  return steps;
}
