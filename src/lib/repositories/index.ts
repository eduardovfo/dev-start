/**
 * Camada de acesso a dados (repositórios).
 * Hoje: retorna dados mockados. Futuro: pode chamar API com projectId/teamId.
 */
export {
  getTools,
  getToolCategoryOrder,
  getToolCategoryLabels,
} from "./tools";
export { getSteps } from "./steps";
export { getChecklistCategories } from "./checklist";
export {
  getCommands,
  getCommandCategoryOrder,
  getCommandCategoryLabels,
} from "./commands";
export {
  getCommonErrors,
  getErrorCategoryOrder,
  getErrorCategoryLabels,
} from "./commonErrors";
