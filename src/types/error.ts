export type ErrorCategory =
  | "path"
  | "winget"
  | "java"
  | "node"
  | "docker"
  | "wsl"
  | "git"
  | "projeto"
  | "geral";

export interface CommonError {
  id: string;
  title: string;
  category: ErrorCategory;
  cause: string;
  solutionSteps: string[];
  relatedStepId?: string;
}
