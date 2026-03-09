export type InstallMethodType = "winget" | "choco" | "npm" | "download";

export interface InstallMethod {
  type: InstallMethodType;
  command: string;
  recommended?: boolean;
}

export type ToolCategory =
  | "ides-editores"
  | "ferramentas-desenvolvimento"
  | "banco-dados"
  | "apis"
  | "terminal-produtividade"
  | "build"
  | "utilidades"
  | "extras"
  | "ia"
  | "transferencia"
  | "linux-windows";

export interface Tool {
  id: string;
  name: string;
  description: string;
  category: ToolCategory;
  required: boolean;
  installMethods: InstallMethod[];
  validationCommand?: string;
  notes?: string[];
}
