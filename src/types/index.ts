/**
 * Reexporta todos os tipos do domínio.
 * Importar de @/types ou @/types/<domínio>.
 */
export type { Tool, ToolCategory, InstallMethod, InstallMethodType } from "./tool";
export type { Step, StepLink, StepSection } from "./step";
export type { UsefulCommand, CommandCategory } from "./command";
export type { CommonError, ErrorCategory } from "./error";
export type { ProgressState } from "./progress";
export type { User, Project, Team } from "./common";
export type { ChecklistCategory, ChecklistOption } from "./checklist";
